import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productManufacturerAddJsonHandler = new Hono().post(
  '/product.manufacturer.add.json',
  sValidator('query', v.object({ product_id: v.string(), manufacturer: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
