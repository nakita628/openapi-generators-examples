import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cartCouponCountJsonHandler = new Hono().get(
  '/cart.coupon.count.json',
  sValidator(
    'query',
    type({
      'store_id?': 'string',
      'date_start_from?': 'string',
      'date_start_to?': 'string',
      'date_end_from?': 'string',
      'date_end_to?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
