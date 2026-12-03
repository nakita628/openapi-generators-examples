import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cartCouponCountJsonHandler = new Hono().get(
  '/cart.coupon.count.json',
  sValidator(
    'query',
    z.object({
      store_id: z.string().exactOptional(),
      date_start_from: z.string().exactOptional(),
      date_start_to: z.string().exactOptional(),
      date_end_from: z.string().exactOptional(),
      date_end_to: z.string().exactOptional(),
      avail: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
