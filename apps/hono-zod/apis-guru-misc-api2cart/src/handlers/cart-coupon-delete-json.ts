import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cartCouponDeleteJsonHandler = new Hono().delete(
  '/cart.coupon.delete.json',
  sValidator('query', z.object({ id: z.string(), store_id: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
