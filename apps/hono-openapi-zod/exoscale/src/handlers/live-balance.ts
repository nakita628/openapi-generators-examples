import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { RateLimitedSchema, LiveBalanceSchema } from '../components'

export const liveBalanceHandler = new Hono().get(
  '/live-balance',
  describeRoute({
    tags: ['organization'],
    responses: {
      '200': {
        description: '200',
        content: { 'application/json': { schema: resolver(LiveBalanceSchema) } },
      },
      '429': {
        description: '429',
        content: { 'application/json': { schema: resolver(RateLimitedSchema) } },
      },
    },
    description: '[BETA] Returns the live-balance of the current organization.',
    summary: '[BETA] Retrieve the live-balance',
    operationId: 'get-live-balance',
  }),
  (c) => { throw new Error('Not implemented') },
)
