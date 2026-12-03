import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommerceDiscountRedemptionResponseSchema,
  CommercePriceTransitionResponseSchema,
  CommerceSubscriptionItemSchema,
} from '../components'

const t = initTRPC.create()

export const billingRouter = t.router({
  postBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrial: t.procedure
    .input(
      type({
        subscription_item_id: 'string',
        extend_to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'RFC3339 timestamp to extend the free trial to.\nMust be in the future and not more than 365 days from now.',
        ),
      }),
    )
    .output(CommerceSubscriptionItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingSubscriptionItemsSubscriptionItemIdPriceTransition: t.procedure
    .input(
      type({
        subscription_item_id: 'string',
        from_price_id: type('string').describe('The current price ID of the subscription item.'),
        to_price_id: type('string').describe('The target price ID to transition to.'),
      }),
    )
    .output(CommercePriceTransitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingSubscriptionItemsSubscriptionItemIdDiscounts: t.procedure
    .input(
      type({
        subscription_item_id: 'string',
        discount_id: type('string').describe(
          'The ID of the discount to apply to the subscription item.',
        ),
      }),
    )
    .output(CommerceDiscountRedemptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountId: t.procedure
    .input(type({ subscription_item_id: 'string', discount_id: 'string' }))
    .output(CommerceDiscountRedemptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
