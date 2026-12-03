import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const customerGroupAddJsonHandler = new Hono().post(
  '/customer.group.add.json',
  tbValidator(
    'query',
    Type.Object({
      name: Type.String(),
      store_id: Type.Optional(Type.String()),
      stores_ids: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
