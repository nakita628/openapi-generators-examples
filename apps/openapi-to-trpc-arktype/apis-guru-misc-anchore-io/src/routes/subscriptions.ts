import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubscriptionListSchema, SubscriptionRequestSchema } from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(type({ 'subscription_key?': 'string', 'subscription_type?': 'string' }))
    .output(SubscriptionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptions: t.procedure
    .input(SubscriptionRequestSchema)
    .output(SubscriptionListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .output(SubscriptionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        subscriptionId: 'string',
        'active?': type('boolean').describe('Toggle the subscription processing on or off'),
        'subscription_value?': type('string | null').describe(
          'The new subscription value, e.g. the new tag to be subscribed to',
        ),
      }),
    )
    .output(SubscriptionListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsSubscriptionId: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
