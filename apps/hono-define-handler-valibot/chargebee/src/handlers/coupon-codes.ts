import { Hono } from 'hono'
import {
  getCouponCodesHandler,
  getCouponCodesCouponCodeCodeHandler,
  postCouponCodesCouponCodeCodeArchiveHandler,
} from '../routes'

export const couponCodesHandler = new Hono()
  .get(
    '/coupon_codes',
    getCouponCodesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/coupon_codes/:coupon-code-code',
    getCouponCodesCouponCodeCodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupon_codes/:coupon-code-code/archive',
    postCouponCodesCouponCodeCodeArchiveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
