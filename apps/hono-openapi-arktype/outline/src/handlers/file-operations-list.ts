import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({ 'data?': type(FileOperationSchema).array(), 'pagination?': PaginationSchema }),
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
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({ type: type("'export' | 'import'").describe('The type of fileOperation') }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
