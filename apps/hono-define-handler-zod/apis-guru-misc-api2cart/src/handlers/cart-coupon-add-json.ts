import { Hono } from 'hono'
import { postCartCouponAddJsonHandler } from '../routes'

export const cartCouponAddJsonHandler = new Hono().post(
  '/cart.coupon.add.json',
  postCartCouponAddJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
