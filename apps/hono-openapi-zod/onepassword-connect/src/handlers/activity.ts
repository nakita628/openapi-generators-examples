import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorResponseSchema, APIRequestSchema } from '../components'

export const activityHandler = new Hono().get(
  '/activity',
  describeRoute({
    operationId: 'GetApiActivity',
    tags: ['Activity'],
    summary: 'Retrieve a list of API Requests that have been made.',
    security: [{ ConnectToken: [] }],
    responses: {
      '200': {
        description: 'OK',
        headers: {
          'Content-Range': {
            description:
              'An decription of what part of the collection has been returned as well as the total size.',
            schema: { type: 'string', example: '1-50/1134' },
          },
        },
        content: { 'application/json': { schema: resolver(z.array(APIRequestSchema)) } },
      },
      '401': {
        description: 'Invalid or missing token',
        content: {
          'application/json': {
            schema: resolver(ErrorResponseSchema),
            example: { status: 401, message: 'Invalid token signature' },
          },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(50)
        .meta({ examples: [10] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .meta({ examples: [50] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
