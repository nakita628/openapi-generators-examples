import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubscriptionResponseSchema } from '../components'

const t = initTRPC.create()

export const subscriptionRouter = t.router({
  getSubscription: t.procedure
    .input(type({ 'limit?': 'string', 'continuation_token?': 'string' }))
    .output(SubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
