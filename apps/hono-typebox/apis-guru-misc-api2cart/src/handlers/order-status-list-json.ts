import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const orderStatusListJsonHandler = new Hono().get(
  '/order.status.list.json',
  tbValidator('query', Type.Object({ store_id: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
