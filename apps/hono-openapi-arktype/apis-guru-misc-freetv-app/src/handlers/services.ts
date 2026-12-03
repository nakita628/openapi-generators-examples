import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ApiResponseSchema } from '../components'

export const servicesHandler = new Hono().get(
  '/services',
  describeRoute({
    description: 'Get the current latest news to user',
    operationId: 'getLatestNews',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        description: 'OK',
      },
    },
    summary: 'Query the latest news',
  }),
  validator(
    'query',
    type({
      mobile: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      funcs: "'getLatestNewsForChatGPT'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
