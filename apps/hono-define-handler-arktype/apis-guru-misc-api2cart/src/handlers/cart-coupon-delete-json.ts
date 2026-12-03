import { Hono } from 'hono'
import { deleteCartCouponDeleteJsonHandler } from '../routes'

export const cartCouponDeleteJsonHandler = new Hono().delete(
  '/cart.coupon.delete.json',
  deleteCartCouponDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
