import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      mobile: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      funcs: v.literal('getLatestNewsForChatGPT'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
