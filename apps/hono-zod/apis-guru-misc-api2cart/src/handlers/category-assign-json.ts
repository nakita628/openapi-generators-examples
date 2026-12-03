import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoryAssignJsonHandler = new Hono().post(
  '/category.assign.json',
  sValidator(
    'query',
    z.object({
      product_id: z.string(),
      category_id: z.string(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
