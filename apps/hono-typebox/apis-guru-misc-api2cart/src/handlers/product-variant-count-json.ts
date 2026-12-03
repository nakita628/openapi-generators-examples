import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productVariantCountJsonHandler = new Hono().get(
  '/product.variant.count.json',
  tbValidator(
    'query',
    Type.Object({
      created_from: Type.Optional(Type.String()),
      created_to: Type.Optional(Type.String()),
      modified_from: Type.Optional(Type.String()),
      modified_to: Type.Optional(Type.String()),
      category_id: Type.Optional(Type.String()),
      product_id: Type.String(),
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
