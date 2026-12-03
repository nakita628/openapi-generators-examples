import { Hono } from 'hono'
import {
  getEventSubscriptionsHandler,
  postEventSubscriptionsHandler,
  getEventSubscriptionsEventSubscriptionIdHandler,
  patchEventSubscriptionsEventSubscriptionIdHandler,
} from '../routes'

export const eventSubscriptionsHandler = new Hono()
  .get(
    '/event_subscriptions',
    getEventSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/event_subscriptions',
    postEventSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event_subscriptions/:event_subscription_id',
    getEventSubscriptionsEventSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/event_subscriptions/:event_subscription_id',
    patchEventSubscriptionsEventSubscriptionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
