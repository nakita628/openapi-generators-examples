import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const fileOperationsDeleteHandler = new Hono().post(
  '/fileOperations.delete',
  describeRoute({
    tags: ['FileOperations'],
    summary: 'Delete a file operation',
    description:
      'Delete a file operation and its associated files. This is useful for cleaning up completed or failed import/export operations.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                success: z
                  .boolean()
                  .meta({ examples: [true] })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'fileOperationsDelete',
  }),
  validator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the file operation.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
