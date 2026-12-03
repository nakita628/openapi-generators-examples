import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoryImageDeleteJsonHandler = new Hono().delete(
  '/category.image.delete.json',
  sValidator(
    'query',
    z.object({
      category_id: z.string(),
      image_id: z.string(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
