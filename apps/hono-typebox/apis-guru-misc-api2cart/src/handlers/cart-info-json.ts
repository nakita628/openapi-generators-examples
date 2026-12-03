import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cartInfoJsonHandler = new Hono().get(
  '/cart.info.json',
  tbValidator(
    'query',
    Type.Object({
      params: Type.Optional(Type.String({ default: 'store_name,store_url,db_prefix' })),
      response_fields: Type.Optional(Type.String()),
      exclude: Type.Optional(Type.String()),
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
