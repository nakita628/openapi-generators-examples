import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const dataAttributesDeleteHandler = new Hono().post(
  '/dataAttributes.delete',
  describeRoute({
    tags: ['DataAttributes'],
    summary: 'Delete a data attribute',
    description: 'Delete a data attribute. Only admins can delete data attributes.',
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
    operationId: 'dataAttributesDelete',
  }),
  validator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
