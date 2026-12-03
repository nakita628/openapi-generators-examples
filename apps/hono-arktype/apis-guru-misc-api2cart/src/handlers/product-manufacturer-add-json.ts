import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productManufacturerAddJsonHandler = new Hono().post(
  '/product.manufacturer.add.json',
  sValidator('query', type({ product_id: 'string', manufacturer: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
