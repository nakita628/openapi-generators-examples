import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productInfoJsonHandler = new Hono().get(
  '/product.info.json',
  sValidator(
    'query',
    z.object({
      id: z.string(),
      params: z.string().default('id,name,description,price,categories_ids').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      currency_id: z.string().exactOptional(),
      report_request_id: z.string().exactOptional(),
      disable_report_cache: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
