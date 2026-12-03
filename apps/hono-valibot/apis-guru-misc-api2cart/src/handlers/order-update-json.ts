import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const orderUpdateJsonHandler = new Hono().put(
  '/order.update.json',
  sValidator(
    'query',
    v.object({
      order_id: v.string(),
      store_id: v.optional(v.string()),
      order_status: v.optional(v.string()),
      comment: v.optional(v.string()),
      admin_comment: v.optional(v.string()),
      admin_private_comment: v.optional(v.string()),
      date_modified: v.optional(v.string()),
      date_finished: v.optional(v.string()),
      financial_status: v.optional(v.string()),
      fulfillment_status: v.optional(v.string()),
      order_payment_method: v.optional(v.string()),
      send_notifications: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
