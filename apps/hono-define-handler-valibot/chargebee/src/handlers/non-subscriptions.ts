import { Hono } from 'hono'
import { postNonSubscriptionsNonSubscriptionAppIdOneTimePurchaseHandler } from '../routes'

export const nonSubscriptionsHandler = new Hono().post(
  '/non_subscriptions/:non-subscription-app-id/one_time_purchase',
  postNonSubscriptionsNonSubscriptionAppIdOneTimePurchaseHandler(
    async (c, { param, header, form }) => { throw new Error('Not implemented') },
  ),
)
