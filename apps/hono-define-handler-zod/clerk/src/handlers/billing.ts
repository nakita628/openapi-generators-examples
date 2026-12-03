import { Hono } from 'hono'
import {
  postBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrialHandler,
  postBillingSubscriptionItemsSubscriptionItemIdPriceTransitionHandler,
  postBillingSubscriptionItemsSubscriptionItemIdDiscountsHandler,
  deleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountIdHandler,
} from '../routes'

export const billingHandler = new Hono()
  .post(
    '/billing/subscription_items/:subscription_item_id/extend_free_trial',
    postBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrialHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/billing/subscription_items/:subscription_item_id/price_transition',
    postBillingSubscriptionItemsSubscriptionItemIdPriceTransitionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/billing/subscription_items/:subscription_item_id/discounts',
    postBillingSubscriptionItemsSubscriptionItemIdDiscountsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/billing/subscription_items/:subscription_item_id/discounts/:discount_id',
    deleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
