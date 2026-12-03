import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const attributeUnassignGroupJsonHandler = new Hono().post(
  '/attribute.unassign.group.json',
  tbValidator('query', Type.Object({ id: Type.String(), group_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
