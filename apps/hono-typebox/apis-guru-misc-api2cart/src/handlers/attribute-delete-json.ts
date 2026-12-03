import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const attributeDeleteJsonHandler = new Hono().delete(
  '/attribute.delete.json',
  tbValidator('query', Type.Object({ store_id: Type.Optional(Type.String()), id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
