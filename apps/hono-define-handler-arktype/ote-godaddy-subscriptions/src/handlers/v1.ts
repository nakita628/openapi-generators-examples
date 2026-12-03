import { Hono } from 'hono'
import {
  getV1SubscriptionsHandler,
  getV1SubscriptionsProductGroupsHandler,
  getV1SubscriptionsSubscriptionIdHandler,
  deleteV1SubscriptionsSubscriptionIdHandler,
  patchV1SubscriptionsSubscriptionIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/subscriptions',
    getV1SubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/subscriptions/productGroups',
    getV1SubscriptionsProductGroupsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/subscriptions/:subscriptionId',
    getV1SubscriptionsSubscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/subscriptions/:subscriptionId',
    deleteV1SubscriptionsSubscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/subscriptions/:subscriptionId',
    patchV1SubscriptionsSubscriptionIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
