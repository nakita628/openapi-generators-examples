import { Hono } from 'hono'
import {
  getV1BillingPlansHandler,
  postV1BillingPlansHandler,
  getV1BillingPlansIdHandler,
  patchV1BillingPlansIdHandler,
  postV1BillingPlansIdActivateHandler,
  postV1BillingPlansIdDeactivateHandler,
  postV1BillingPlansIdUpdatePricingSchemesHandler,
  postV1BillingSubscriptionsHandler,
  getV1BillingSubscriptionsIdHandler,
  patchV1BillingSubscriptionsIdHandler,
  postV1BillingSubscriptionsIdReviseHandler,
  postV1BillingSubscriptionsIdSuspendHandler,
  postV1BillingSubscriptionsIdCancelHandler,
  postV1BillingSubscriptionsIdActivateHandler,
  postV1BillingSubscriptionsIdCaptureHandler,
  getV1BillingSubscriptionsIdTransactionsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/billing/plans',
    getV1BillingPlansHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/plans',
    postV1BillingPlansHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/billing/plans/:id',
    getV1BillingPlansIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/billing/plans/:id',
    patchV1BillingPlansIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/plans/:id/activate',
    postV1BillingPlansIdActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/plans/:id/deactivate',
    postV1BillingPlansIdDeactivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/plans/:id/update-pricing-schemes',
    postV1BillingPlansIdUpdatePricingSchemesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/subscriptions',
    postV1BillingSubscriptionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/billing/subscriptions/:id',
    getV1BillingSubscriptionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/billing/subscriptions/:id',
    patchV1BillingSubscriptionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/subscriptions/:id/revise',
    postV1BillingSubscriptionsIdReviseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/subscriptions/:id/suspend',
    postV1BillingSubscriptionsIdSuspendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/subscriptions/:id/cancel',
    postV1BillingSubscriptionsIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/subscriptions/:id/activate',
    postV1BillingSubscriptionsIdActivateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/subscriptions/:id/capture',
    postV1BillingSubscriptionsIdCaptureHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/billing/subscriptions/:id/transactions',
    getV1BillingSubscriptionsIdTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
