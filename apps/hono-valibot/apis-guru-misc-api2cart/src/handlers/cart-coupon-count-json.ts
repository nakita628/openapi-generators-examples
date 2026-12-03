import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cartCouponCountJsonHandler = new Hono().get(
  '/cart.coupon.count.json',
  sValidator(
    'query',
    v.object({
      store_id: v.optional(v.string()),
      date_start_from: v.optional(v.string()),
      date_start_to: v.optional(v.string()),
      date_end_from: v.optional(v.string()),
      date_end_to: v.optional(v.string()),
      avail: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
