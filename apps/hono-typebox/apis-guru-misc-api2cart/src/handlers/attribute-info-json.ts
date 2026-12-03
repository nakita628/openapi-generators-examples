import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const attributeInfoJsonHandler = new Hono().get(
  '/attribute.info.json',
  tbValidator(
    'query',
    Type.Object({
      id: Type.String(),
      store_id: Type.Optional(Type.String()),
      lang_id: Type.Optional(Type.String()),
      params: Type.Optional(Type.String({ default: 'force_all' })),
      exclude: Type.Optional(Type.String()),
      response_fields: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
