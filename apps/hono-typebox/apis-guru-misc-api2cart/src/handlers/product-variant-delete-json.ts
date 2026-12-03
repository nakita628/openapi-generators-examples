import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productVariantDeleteJsonHandler = new Hono().delete(
  '/product.variant.delete.json',
  tbValidator('query', Type.Object({ id: Type.String(), product_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
