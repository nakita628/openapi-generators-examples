import { Hono } from 'hono'
import { getOmnichannelSubscriptionItemsOmnichannelSubscriptionItemIdScheduledChangesHandler } from '../routes'

export const omnichannelSubscriptionItemsHandler = new Hono().get(
  '/omnichannel_subscription_items/:omnichannel-subscription-item-id/scheduled_changes',
  getOmnichannelSubscriptionItemsOmnichannelSubscriptionItemIdScheduledChangesHandler(
    async (c, { param, query, header }) => { throw new Error('Not implemented') },
  ),
)
