import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productAttributeValueUnsetJsonHandler = new Hono().post(
  '/product.attribute.value.unset.json',
  sValidator(
    'query',
    z.object({
      product_id: z.string(),
      attribute_id: z.string(),
      store_id: z.string().exactOptional(),
      include_default: z.stringbool().default(false).exactOptional(),
      reindex: z.stringbool().default(true).exactOptional(),
      clear_cache: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
