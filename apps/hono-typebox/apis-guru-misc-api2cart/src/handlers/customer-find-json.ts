import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const customerFindJsonHandler = new Hono().get(
  '/customer.find.json',
  tbValidator(
    'query',
    Type.Object({
      find_value: Type.String(),
      find_where: Type.Optional(Type.String({ default: 'email' })),
      find_params: Type.Optional(Type.String({ default: 'whole_words' })),
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
