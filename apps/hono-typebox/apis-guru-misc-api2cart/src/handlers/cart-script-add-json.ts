import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cartScriptAddJsonHandler = new Hono().post(
  '/cart.script.add.json',
  tbValidator(
    'query',
    Type.Object({
      name: Type.Optional(Type.String()),
      description: Type.Optional(Type.String()),
      html: Type.Optional(Type.String()),
      src: Type.Optional(Type.String()),
      load_method: Type.Optional(Type.String()),
      scope: Type.Optional(Type.String({ default: 'storefront' })),
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
