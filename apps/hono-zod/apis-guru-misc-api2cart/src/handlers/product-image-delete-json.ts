import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productImageDeleteJsonHandler = new Hono().delete(
  '/product.image.delete.json',
  sValidator(
    'query',
    z.object({ product_id: z.string(), id: z.string(), store_id: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
