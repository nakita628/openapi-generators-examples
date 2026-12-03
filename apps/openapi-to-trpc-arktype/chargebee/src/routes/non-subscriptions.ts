import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NonSubscriptionSchema } from '../components'

const t = initTRPC.create()

export const nonSubscriptionsRouter = t.router({
  postNonSubscriptionsNonSubscriptionAppIdOneTimePurchase: t.procedure
    .input(type({ 'non-subscription-app-id': 'string' }))
    .output(
      type({
        non_subscription: NonSubscriptionSchema.describe(
          'Resource object representing non_subscription\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
