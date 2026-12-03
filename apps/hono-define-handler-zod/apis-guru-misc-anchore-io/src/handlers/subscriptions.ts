import { Hono } from 'hono'
import {
  getSubscriptionsHandler,
  postSubscriptionsHandler,
  getSubscriptionsSubscriptionIdHandler,
  putSubscriptionsSubscriptionIdHandler,
  deleteSubscriptionsSubscriptionIdHandler,
} from '../routes'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    getSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions',
    postSubscriptionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscriptionId',
    getSubscriptionsSubscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscriptions/:subscriptionId',
    putSubscriptionsSubscriptionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscriptions/:subscriptionId',
    deleteSubscriptionsSubscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
