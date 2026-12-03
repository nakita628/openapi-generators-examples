import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InAppSubscriptionSchema } from '../components'

const t = initTRPC.create()

export const inAppSubscriptionsRouter = t.router({
  postInAppSubscriptionsInAppSubscriptionAppIdRetrieve: t.procedure
    .input(type({ 'in-app-subscription-app-id': 'string' }))
    .output(
      type({
        in_app_subscriptions: type(
          InAppSubscriptionSchema.describe('Resource object representing in_app_subscription'),
        )
          .array()
          .describe('Array of in_app_subscription object\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInAppSubscriptionsInAppSubscriptionAppIdImportReceipt: t.procedure
    .input(type({ 'in-app-subscription-app-id': 'string' }))
    .output(
      type({
        in_app_subscriptions: type(
          InAppSubscriptionSchema.describe('Resource object representing in_app_subscription'),
        )
          .array()
          .describe('Array of in_app_subscription object\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInAppSubscriptionsInAppSubscriptionAppIdImportSubscription: t.procedure
    .input(type({ 'in-app-subscription-app-id': 'string' }))
    .output(
      type({
        in_app_subscription: InAppSubscriptionSchema.describe(
          'Resource object representing in_app_subscription\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInAppSubscriptionsInAppSubscriptionAppIdProcessPurchaseCommand: t.procedure
    .input(type({ 'in-app-subscription-app-id': 'string' }))
    .output(
      type({
        in_app_subscription: InAppSubscriptionSchema.describe(
          'Resource object representing in_app_subscription\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
