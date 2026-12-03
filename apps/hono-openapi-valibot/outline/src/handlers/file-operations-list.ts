import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({ data: v.array(FileOperationSchema), pagination: PaginationSchema }),
              ),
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
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.object({
        type: v.pipe(
          v.picklist(['export', 'import']),
          v.description('The type of fileOperation'),
          v.metadata({ examples: ['export'] }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
