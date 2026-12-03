import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cartCouponDeleteJsonHandler = new Hono().delete(
  '/cart.coupon.delete.json',
  sValidator('query', type({ id: 'string', 'store_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
