import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { RateLimitedSchema, LiveBalanceSchema } from '../components'

export const liveBalanceHandler = new Hono().get(
  '/live-balance',
  describeRoute({
    tags: ['organization'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(LiveBalanceSchema)) },
        },
      },
      '429': {
        description: '429',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(RateLimitedSchema)) },
        },
      },
    },
    description: '[BETA] Returns the live-balance of the current organization.',
    summary: '[BETA] Retrieve the live-balance',
    operationId: 'get-live-balance',
  }),
  (c) => { throw new Error('Not implemented') },
)
