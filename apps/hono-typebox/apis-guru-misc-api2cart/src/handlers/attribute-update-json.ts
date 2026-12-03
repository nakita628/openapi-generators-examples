import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const attributeUpdateJsonHandler = new Hono().post(
  '/attribute.update.json',
  tbValidator(
    'query',
    Type.Object({
      id: Type.String(),
      name: Type.String(),
      store_id: Type.Optional(Type.String()),
      lang_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
