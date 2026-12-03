import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productManufacturerAddJsonHandler = new Hono().post(
  '/product.manufacturer.add.json',
  tbValidator('query', Type.Object({ product_id: Type.String(), manufacturer: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
