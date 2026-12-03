import { Hono } from 'hono'
import {
  getSubscriptionsSubscriptionIdHandler,
  postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsHandler,
  putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordIdHandler,
  getSubscriptionsSubscriptionIdUsageRecordsHandler,
} from '../routes'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions/:subscriptionId',
    getSubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscriptionId/items/:subscriptionItemId/usage-records',
    postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/subscriptions/:subscriptionId/items/:subscriptionItemId/usage-records/:usageRecordId',
    putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/subscriptions/:subscriptionId/usage-records',
    getSubscriptionsSubscriptionIdUsageRecordsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
