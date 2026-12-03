import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const accountCartListJsonHandler = new Hono().get(
  '/account.cart.list.json',
  tbValidator(
    'query',
    Type.Object({
      params: Type.Optional(Type.String({ default: 'force_all' })),
      exclude: Type.Optional(Type.String()),
      request_from_date: Type.Optional(Type.String()),
      request_to_date: Type.Optional(Type.String()),
      store_url: Type.Optional(Type.String()),
      store_key: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
