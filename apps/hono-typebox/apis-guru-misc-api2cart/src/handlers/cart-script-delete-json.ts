import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cartScriptDeleteJsonHandler = new Hono().delete(
  '/cart.script.delete.json',
  tbValidator('query', Type.Object({ id: Type.String(), store_id: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
