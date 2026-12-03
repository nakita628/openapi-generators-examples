import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { APIRequestSchema, ErrorResponseSchema } from '../components'

export const activityHandler = new Hono().get(
  '/activity',
  describeRoute({
    operationId: 'GetApiActivity',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(APIRequestSchema).array()) } },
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
