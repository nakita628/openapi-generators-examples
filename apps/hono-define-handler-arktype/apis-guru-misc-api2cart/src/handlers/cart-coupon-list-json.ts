import { Hono } from 'hono'
import { getCartCouponListJsonHandler } from '../routes'

export const cartCouponListJsonHandler = new Hono().get(
  '/cart.coupon.list.json',
  getCartCouponListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
