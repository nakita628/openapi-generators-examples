import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const orderInfoJsonHandler = new Hono().get(
  '/order.info.json',
  sValidator(
    'query',
    v.object({
      order_id: v.optional(v.string()),
      id: v.optional(v.string()),
      params: v.optional(v.string(), 'order_id,customer,totals,address,items,bundles,status'),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      store_id: v.optional(v.string()),
      enable_cache: v.optional(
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
