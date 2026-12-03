import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIRequestSchema, ErrorResponseSchema } from '../components'

export const activityHandler = new Hono().get(
  '/activity',
  describeRoute({
    operationId: 'GetApiActivity',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(APIRequestSchema)) } },
        description: 'OK',
        headers: {
          'Content-Range': {
            description:
              'An decription of what part of the collection has been returned as well as the total size.',
            schema: { example: '1-50/1134', type: 'string' },
          },
        },
      },
      '401': {
        content: {
          'application/json': {
            example: { message: 'Invalid token signature', status: 401 },
            schema: resolver(ErrorResponseSchema),
          },
        },
        description: 'Invalid or missing token',
      },
    },
    security: [{ ConnectToken: [] }],
    summary: 'Retrieve a list of API Requests that have been made.',
    tags: ['Activity'],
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
