import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productManufacturerAddJsonHandler = new Hono().post(
  '/product.manufacturer.add.json',
  sValidator('query', z.object({ product_id: z.string(), manufacturer: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
