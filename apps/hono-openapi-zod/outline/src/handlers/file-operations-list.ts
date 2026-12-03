import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaginationSchema,
  SortingSchema,
  FileOperationSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const fileOperationsListHandler = new Hono().post(
  '/fileOperations.list',
  describeRoute({
    tags: ['FileOperations'],
    summary: 'List all file operations',
    description:
      'List all file operations for the current workspace, filtered by type (import or export).',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z.array(FileOperationSchema).exactOptional(),
                pagination: PaginationSchema.exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'fileOperationsList',
  }),
  validator(
    'json',
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        type: z
          .enum(['export', 'import'])
          .meta({ description: 'The type of fileOperation', examples: ['export'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
