import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productChildItemInfoJsonHandler = new Hono().get(
  '/product.child_item.info.json',
  sValidator(
    'query',
    z.object({
      params: z.string().default('force_all').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      product_id: z.string(),
      id: z.string(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      currency_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
