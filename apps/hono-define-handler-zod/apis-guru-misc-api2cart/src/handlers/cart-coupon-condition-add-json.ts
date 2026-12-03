import { Hono } from 'hono'
import { postCartCouponConditionAddJsonHandler } from '../routes'

export const cartCouponConditionAddJsonHandler = new Hono().post(
  '/cart.coupon.condition.add.json',
  postCartCouponConditionAddJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
