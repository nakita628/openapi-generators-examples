import { initTRPC } from '@trpc/server'
import { rateLimitRouter } from './rate-limit'
import { userRateLimitRouter } from './user-rate-limit'

const t = initTRPC.create()

export const appRouter = t.router({
  rateLimit: rateLimitRouter,
  userRateLimit: userRateLimitRouter,
})
