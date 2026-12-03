import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productFindJsonHandler = new Hono().get(
  '/product.find.json',
  tbValidator(
    'query',
    Type.Object({
      find_value: Type.String(),
      find_where: Type.Optional(Type.String({ default: 'name' })),
      find_params: Type.Optional(Type.String({ default: 'whole_words' })),
      find_what: Type.Optional(Type.String({ default: 'product' })),
      lang_id: Type.Optional(Type.String()),
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
