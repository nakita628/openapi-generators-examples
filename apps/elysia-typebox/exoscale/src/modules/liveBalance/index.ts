import { Elysia } from 'elysia'
import { LiveBalanceSchema, RateLimitedSchema } from '../../components/schemas'
import { LiveBalanceModel } from './model'

export const liveBalance = new Elysia()
  .model({ LiveBalance: LiveBalanceSchema, RateLimited: RateLimitedSchema })
  .get('/live-balance', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LiveBalance', 429: 'RateLimited' },
    detail: {
      tags: ['organization'],
      summary: '[BETA] Retrieve the live-balance',
      description: '[BETA] Returns the live-balance of the current organization.',
      operationId: 'get-live-balance',
    },
  })
