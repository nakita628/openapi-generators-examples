import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      mobile: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.literal(1),
      ),
      funcs: z.literal('getLatestNewsForChatGPT'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
