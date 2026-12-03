import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productCountJsonHandler = new Hono().get(
  '/product.count.json',
  sValidator(
    'query',
    v.object({
      category_id: v.optional(v.string()),
      created_from: v.optional(v.string()),
      created_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      avail_view: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      avail_sale: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      product_ids: v.optional(v.string()),
      report_request_id: v.optional(v.string()),
      disable_report_cache: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      brand_name: v.optional(v.string()),
      product_attributes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      status: v.optional(v.string()),
      type: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
