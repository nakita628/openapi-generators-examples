import { Hono } from 'hono'
import {
  getCouponSetsHandler,
  postCouponSetsHandler,
  postCouponSetsCouponSetIdUpdateHandler,
  getCouponSetsCouponSetIdHandler,
  postCouponSetsCouponSetIdAddCouponCodesHandler,
  postCouponSetsCouponSetIdDeleteUnusedCouponCodesHandler,
  postCouponSetsCouponSetIdDeleteHandler,
} from '../routes'

export const couponSetsHandler = new Hono()
  .get(
    '/coupon_sets',
    getCouponSetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupon_sets',
    postCouponSetsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupon_sets/:coupon-set-id/update',
    postCouponSetsCouponSetIdUpdateHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/coupon_sets/:coupon-set-id',
    getCouponSetsCouponSetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupon_sets/:coupon-set-id/add_coupon_codes',
    postCouponSetsCouponSetIdAddCouponCodesHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupon_sets/:coupon-set-id/delete_unused_coupon_codes',
    postCouponSetsCouponSetIdDeleteUnusedCouponCodesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupon_sets/:coupon-set-id/delete',
    postCouponSetsCouponSetIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
