import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productImageDeleteJsonHandler = new Hono().delete(
  '/product.image.delete.json',
  tbValidator(
    'query',
    Type.Object({
      product_id: Type.String(),
      id: Type.String(),
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
