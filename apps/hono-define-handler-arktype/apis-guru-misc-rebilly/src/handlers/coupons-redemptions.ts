import { Hono } from 'hono'
import {
  getCouponsRedemptionsHandler,
  postCouponsRedemptionsHandler,
  getCouponsRedemptionsIdHandler,
  postCouponsRedemptionsIdCancelHandler,
} from '../routes'

export const couponsRedemptionsHandler = new Hono()
  .get(
    '/coupons-redemptions',
    getCouponsRedemptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupons-redemptions',
    postCouponsRedemptionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/coupons-redemptions/:id',
    getCouponsRedemptionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupons-redemptions/:id/cancel',
    postCouponsRedemptionsIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
