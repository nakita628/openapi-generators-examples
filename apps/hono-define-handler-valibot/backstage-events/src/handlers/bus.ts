import { Hono } from 'hono'
import {
  postBusV1EventsHandler,
  putBusV1SubscriptionsSubscriptionIdHandler,
  getBusV1SubscriptionsSubscriptionIdEventsHandler,
} from '../routes'

export const busHandler = new Hono()
  .post(
    '/bus/v1/events',
    postBusV1EventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bus/v1/subscriptions/:subscriptionId',
    putBusV1SubscriptionsSubscriptionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bus/v1/subscriptions/:subscriptionId/events',
    getBusV1SubscriptionsSubscriptionIdEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
