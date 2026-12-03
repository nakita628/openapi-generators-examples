import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(z.object({ data: FileOperationSchema.exactOptional() })),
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
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the file operation.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
