import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productImageUpdateJsonHandler = new Hono().put(
  '/product.image.update.json',
  sValidator(
    'query',
    z.object({
      product_id: z.string(),
      image_name: z.string().exactOptional(),
      type: z.string().default('additional').exactOptional(),
      label: z.string().exactOptional(),
      position: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id: z.string(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      hidden: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
