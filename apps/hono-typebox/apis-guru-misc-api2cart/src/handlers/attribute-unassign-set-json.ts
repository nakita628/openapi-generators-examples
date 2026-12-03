import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const attributeUnassignSetJsonHandler = new Hono().post(
  '/attribute.unassign.set.json',
  tbValidator('query', Type.Object({ id: Type.String(), attribute_set_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
