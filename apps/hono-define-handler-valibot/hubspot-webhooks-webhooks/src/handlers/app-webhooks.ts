import { Hono } from 'hono'
import {
  getAppWebhooks202609AppIdSettingsHandler,
  putAppWebhooks202609AppIdSettingsHandler,
  deleteAppWebhooks202609AppIdSettingsHandler,
  getAppWebhooks202609AppIdSubscriptionsHandler,
  postAppWebhooks202609AppIdSubscriptionsHandler,
  postAppWebhooks202609AppIdSubscriptionsBatchUpdateHandler,
  getAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler,
  deleteAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler,
  patchAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler,
} from '../routes'

export const appWebhooksHandler = new Hono()
  .get(
    '/app-webhooks/2026-09/:appId/settings',
    getAppWebhooks202609AppIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/app-webhooks/2026-09/:appId/settings',
    putAppWebhooks202609AppIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/app-webhooks/2026-09/:appId/settings',
    deleteAppWebhooks202609AppIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app-webhooks/2026-09/:appId/subscriptions',
    getAppWebhooks202609AppIdSubscriptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app-webhooks/2026-09/:appId/subscriptions',
    postAppWebhooks202609AppIdSubscriptionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app-webhooks/2026-09/:appId/subscriptions/batch/update',
    postAppWebhooks202609AppIdSubscriptionsBatchUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app-webhooks/2026-09/:appId/subscriptions/:subscriptionId',
    getAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/app-webhooks/2026-09/:appId/subscriptions/:subscriptionId',
    deleteAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/app-webhooks/2026-09/:appId/subscriptions/:subscriptionId',
    patchAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
