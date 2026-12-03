import { Hono } from 'hono'
import {
  getSubscriptionsHandler,
  postSubscriptionsHandler,
  getSubscriptionsSubscriptionIdHandler,
  deleteSubscriptionsSubscriptionIdHandler,
} from '../routes'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    getSubscriptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions',
    postSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscriptionId',
    getSubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscriptions/:subscriptionId',
    deleteSubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
