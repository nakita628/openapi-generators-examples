import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RateLimitsResponseSchema } from '../components'

const t = initTRPC.create()

export const userRateLimitRouter = t.router({
  getUserRateLimit: t.procedure
    .input(type({ 'api_context?': 'string', 'api_name?': 'string' }))
    .output(RateLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
