import { Hono } from 'hono'
import {
  getV1EstimateHandler,
  getV1MinAmountHandler,
  getV1PaymentIndexHandler,
  postV1PaymentIdUpdateMerchantEstimateHandler,
  getV1PaymentPaymentIdHandler,
  postV1PayoutWithdrawalsIdVerifyHandler,
  getV1SubPartnerHandler,
  getV1SubPartnerBalanceIdHandler,
  getV1SubPartnerTransferIdHandler,
  getV1SubPartnerTransfersHandler,
  getV1SubscriptionsHandler,
  getV1SubscriptionsPlansHandler,
  getV1SubscriptionsPlansPlanIdHandler,
  patchV1SubscriptionsPlansPlanIdHandler,
  getV1SubscriptionsSubIdHandler,
  deleteV1SubscriptionsSubIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/estimate',
    getV1EstimateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/min-amount',
    getV1MinAmountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payment/',
    getV1PaymentIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payment/:id/update-merchant-estimate',
    postV1PaymentIdUpdateMerchantEstimateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payment/:payment_id',
    getV1PaymentPaymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payout/:withdrawals-id/verify',
    postV1PayoutWithdrawalsIdVerifyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sub-partner',
    getV1SubPartnerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sub-partner/balance/:id',
    getV1SubPartnerBalanceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sub-partner/transfer/:id',
    getV1SubPartnerTransferIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sub-partner/transfers',
    getV1SubPartnerTransfersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/subscriptions',
    getV1SubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/subscriptions/plans',
    getV1SubscriptionsPlansHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/subscriptions/plans/:plan-id',
    getV1SubscriptionsPlansPlanIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/subscriptions/plans/:plan-id',
    patchV1SubscriptionsPlansPlanIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/subscriptions/:sub_id',
    getV1SubscriptionsSubIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/subscriptions/:sub_id',
    deleteV1SubscriptionsSubIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
