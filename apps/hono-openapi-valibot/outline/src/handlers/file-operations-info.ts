import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  FileOperationSchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const fileOperationsInfoHandler = new Hono().post(
  '/fileOperations.info',
  describeRoute({
    tags: ['FileOperations'],
    summary: 'Retrieve a file operation',
    description:
      'Retrieve the details and current status of a file operation by its unique identifier. File operations represent long-running import or export tasks.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ data: FileOperationSchema }))),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'fileOperationsInfo',
  }),
  validator(
    'json',
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the file operation.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
