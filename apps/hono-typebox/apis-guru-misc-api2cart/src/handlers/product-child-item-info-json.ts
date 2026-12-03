import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productChildItemInfoJsonHandler = new Hono().get(
  '/product.child_item.info.json',
  tbValidator(
    'query',
    Type.Object({
      params: Type.Optional(Type.String({ default: 'force_all' })),
      response_fields: Type.Optional(Type.String()),
      exclude: Type.Optional(Type.String()),
      product_id: Type.String(),
      id: Type.String(),
      store_id: Type.Optional(Type.String()),
      lang_id: Type.Optional(Type.String()),
      currency_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
