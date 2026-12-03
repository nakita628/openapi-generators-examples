import { Hono } from 'hono'
import {
  getCouponsHandler,
  postCouponsCouponIdUpdateForItemsHandler,
  postCouponsCouponIdUnarchiveHandler,
  postCouponsCouponIdDeleteHandler,
  postCouponsCopyHandler,
  getCouponsCouponIdHandler,
  postCouponsCreateForItemsHandler,
} from '../routes'

export const couponsHandler = new Hono()
  .get(
    '/coupons',
    getCouponsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupons/:coupon-id/update_for_items',
    postCouponsCouponIdUpdateForItemsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupons/:coupon-id/unarchive',
    postCouponsCouponIdUnarchiveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupons/:coupon-id/delete',
    postCouponsCouponIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupons/copy',
    postCouponsCopyHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/coupons/:coupon-id',
    getCouponsCouponIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupons/create_for_items',
    postCouponsCreateForItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
