import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productCountJsonHandler = new Hono().get(
  '/product.count.json',
  sValidator(
    'query',
    z.object({
      category_id: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      avail_view: z.stringbool().exactOptional(),
      avail_sale: z.stringbool().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      product_ids: z.string().exactOptional(),
      report_request_id: z.string().exactOptional(),
      disable_report_cache: z.stringbool().default(false).exactOptional(),
      brand_name: z.string().exactOptional(),
      product_attributes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      status: z.string().exactOptional(),
      type: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
