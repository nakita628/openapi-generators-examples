import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoryUnassignJsonHandler = new Hono().post(
  '/category.unassign.json',
  sValidator(
    'query',
    z.object({
      category_id: z.string(),
      product_id: z.string(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
