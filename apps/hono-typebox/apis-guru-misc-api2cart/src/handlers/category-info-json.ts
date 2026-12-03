import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const categoryInfoJsonHandler = new Hono().get(
  '/category.info.json',
  tbValidator(
    'query',
    Type.Object({
      id: Type.String(),
      params: Type.Optional(Type.String({ default: 'id,parent_id,name,description' })),
      response_fields: Type.Optional(Type.String()),
      exclude: Type.Optional(Type.String()),
      store_id: Type.Optional(Type.String()),
      lang_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
