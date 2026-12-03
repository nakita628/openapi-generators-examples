import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const taxClassInfoJsonHandler = new Hono().get(
  '/tax.class.info.json',
  tbValidator(
    'query',
    Type.Object({
      tax_class_id: Type.String(),
      store_id: Type.Optional(Type.String()),
      lang_id: Type.Optional(Type.String()),
      params: Type.Optional(Type.String({ default: 'tax_class_id,name,avail' })),
      response_fields: Type.Optional(Type.String()),
      exclude: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
