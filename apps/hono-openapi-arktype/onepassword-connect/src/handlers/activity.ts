import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(type(APIRequestSchema).array()) } },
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
