import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cartConfigJsonHandler = new Hono().get(
  '/cart.config.json',
  tbValidator(
    'query',
    Type.Object({
      params: Type.Optional(Type.String({ default: 'store_name,store_url,db_prefix' })),
      exclude: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
