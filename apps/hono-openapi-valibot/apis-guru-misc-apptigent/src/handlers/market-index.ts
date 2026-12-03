import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputMarketIndexSchema, OutputMarketIndexSchema, OutputStringSchema } from '../components'

export const marketIndexHandler = new Hono().post(
  '/MarketIndex',
  describeRoute({
    description: 'Get current and historical market index information',
    operationId: 'MarketIndex',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputMarketIndexSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Finance - Market index',
    tags: ['Finance'],
  }),
  validator('json', InputMarketIndexSchema),
  (c) => { throw new Error('Not implemented') },
)
