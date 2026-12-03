import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoryImageAddJsonHandler = new Hono().post(
  '/category.image.add.json',
  sValidator(
    'query',
    z.object({
      category_id: z.string(),
      image_name: z.string(),
      url: z.string(),
      label: z.string().exactOptional(),
      mime: z.string().exactOptional(),
      type: z.enum(['base', 'thumbnail']),
      position: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
