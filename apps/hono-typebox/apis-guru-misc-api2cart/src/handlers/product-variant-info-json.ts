import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productVariantInfoJsonHandler = new Hono().get(
  '/product.variant.info.json',
  tbValidator(
    'query',
    Type.Object({
      params: Type.Optional(Type.String({ default: 'id,name,description,price' })),
      exclude: Type.Optional(Type.String()),
      id: Type.String(),
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
