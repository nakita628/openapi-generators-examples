import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductGroupSchema, SubscriptionListSchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Subscriptions: t.procedure
    .input(
      type({
        'productGroupKeys?': 'string[]',
        'includes?': "'addons' | 'relations'",
        'offset?': 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 2000',
        'sort?': "'expiresAt' | '-expiresAt'",
      }),
    )
    .output(SubscriptionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsProductGroups: t.procedure
    .output(type(ProductGroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubscriptionId: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsSubscriptionId: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        subscriptionId: 'string',
        'paymentProfileId?': type('number.integer').describe(
          'Unique identifier of the payment profile you want to be used for automatic renewal',
        ),
        'renewAuto?': type('boolean').describe(
          'Whether or not you want the Subscription renew automatically',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
