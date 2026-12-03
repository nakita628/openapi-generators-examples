import { Hono } from 'hono'
import {
  postV1PaymentsPayoutsHandler,
  getV1PaymentsPayoutsIdHandler,
  getV1PaymentsPayoutsItemPayoutItemIdHandler,
  postV1PaymentsPayoutsItemPayoutItemIdCancelHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/payments/payouts',
    postV1PaymentsPayoutsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payments/payouts/:id',
    getV1PaymentsPayoutsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payments/payouts-item/:payout_item_id',
    getV1PaymentsPayoutsItemPayoutItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payments/payouts-item/:payout_item_id/cancel',
    postV1PaymentsPayoutsItemPayoutItemIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
