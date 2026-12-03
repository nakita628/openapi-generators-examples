import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const categoryFindJsonHandler = new Hono().get(
  '/category.find.json',
  tbValidator(
    'query',
    Type.Object({
      find_value: Type.String(),
      find_where: Type.Optional(Type.String({ default: 'name' })),
      find_params: Type.Optional(Type.String({ default: 'whole_words' })),
      store_id: Type.Optional(Type.String()),
      lang_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
