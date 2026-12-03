import { Hono } from 'hono'
import {
  getSubscriptionsSubscriptionIdHistoryHandler,
  getSubscriptionsHandler,
  getSubscriptionsSubscriptionIdHandler,
  patchSubscriptionsSubscriptionIdHandler,
  postSubscriptionsSubscriptionIdCancelHandler,
  postSubscriptionsSubscriptionIdPauseHandler,
  postSubscriptionsSubscriptionIdResumeHandler,
  postSubscriptionsSubscriptionIdActivateHandler,
  getSubscriptionsSubscriptionIdUpdatePaymentMethodTransactionHandler,
  patchSubscriptionsSubscriptionIdPreviewHandler,
  postSubscriptionsSubscriptionIdChargeHandler,
  postSubscriptionsSubscriptionIdChargePreviewHandler,
} from '../routes'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions/:subscription_id/history',
    getSubscriptionsSubscriptionIdHistoryHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions',
    getSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscription_id',
    getSubscriptionsSubscriptionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/subscriptions/:subscription_id',
    patchSubscriptionsSubscriptionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription_id/cancel',
    postSubscriptionsSubscriptionIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription_id/pause',
    postSubscriptionsSubscriptionIdPauseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription_id/resume',
    postSubscriptionsSubscriptionIdResumeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription_id/activate',
    postSubscriptionsSubscriptionIdActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscription_id/update-payment-method-transaction',
    getSubscriptionsSubscriptionIdUpdatePaymentMethodTransactionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/subscriptions/:subscription_id/preview',
    patchSubscriptionsSubscriptionIdPreviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription_id/charge',
    postSubscriptionsSubscriptionIdChargeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription_id/charge/preview',
    postSubscriptionsSubscriptionIdChargePreviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
