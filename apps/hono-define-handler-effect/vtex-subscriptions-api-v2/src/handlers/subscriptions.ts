import { Hono } from 'hono'
import {
  getSubscriptionsHandler,
  getSubscriptionsListHandler,
  getSubscriptionsSubscriptionIdHandler,
  patchSubscriptionsSubscriptionIdHandler,
  postSubscriptionsSubscriptionIdAddressesHandler,
  patchSubscriptionsSubscriptionIdCancelHandler,
  getSubscriptionsSubscriptionIdFrequencyOptionsHandler,
} from '../routes'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    getSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/list',
    getSubscriptionsListHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscriptionId',
    getSubscriptionsSubscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/subscriptions/:subscriptionId',
    patchSubscriptionsSubscriptionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscriptionId/addresses',
    postSubscriptionsSubscriptionIdAddressesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/subscriptions/:subscriptionId/cancel',
    patchSubscriptionsSubscriptionIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscriptionId/frequency-options',
    getSubscriptionsSubscriptionIdFrequencyOptionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
