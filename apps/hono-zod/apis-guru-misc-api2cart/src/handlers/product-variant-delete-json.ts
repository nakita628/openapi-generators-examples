import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productVariantDeleteJsonHandler = new Hono().delete(
  '/product.variant.delete.json',
  sValidator('query', z.object({ id: z.string(), product_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
