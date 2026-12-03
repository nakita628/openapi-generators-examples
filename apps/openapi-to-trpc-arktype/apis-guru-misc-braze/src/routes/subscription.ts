import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const subscriptionRouter = t.router({
  getSubscriptionStatusGet: t.procedure
    .input(
      type({ 'subscription_group_id?': 'string', 'external_id?': 'string', 'phone?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionUserStatus: t.procedure
    .input(
      type({
        'external_id?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'phone?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
