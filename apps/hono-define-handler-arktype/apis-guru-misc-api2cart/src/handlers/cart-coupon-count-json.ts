import { Hono } from 'hono'
import { getCartCouponCountJsonHandler } from '../routes'

export const cartCouponCountJsonHandler = new Hono().get(
  '/cart.coupon.count.json',
  getCartCouponCountJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
