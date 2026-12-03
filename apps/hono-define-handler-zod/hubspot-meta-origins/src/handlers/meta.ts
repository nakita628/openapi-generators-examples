import { Hono } from 'hono'
import {
  getMetaNetworkOrigins202609IpRangesHandler,
  getMetaNetworkOrigins202609IpRangesSimpleHandler,
  getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdHandler,
  postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdHandler,
  deleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdHandler,
  postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTestHandler,
} from '../routes'

export const metaHandler = new Hono()
  .get(
    '/meta/network-origins/2026-09/ip-ranges',
    getMetaNetworkOrigins202609IpRangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meta/network-origins/2026-09/ip-ranges/simple',
    getMetaNetworkOrigins202609IpRangesSimpleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId',
    getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId',
    postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId/:subscription-id',
    deleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId/:subscription-id/test',
    postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTestHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
