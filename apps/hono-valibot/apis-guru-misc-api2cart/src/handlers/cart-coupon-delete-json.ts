import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cartCouponDeleteJsonHandler = new Hono().delete(
  '/cart.coupon.delete.json',
  sValidator('query', v.object({ id: v.string(), store_id: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
