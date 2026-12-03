import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productVariantInfoJsonHandler = new Hono().get(
  '/product.variant.info.json',
  sValidator(
    'query',
    z.object({
      params: z.string().default('id,name,description,price').exactOptional(),
      exclude: z.string().exactOptional(),
      id: z.string(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
