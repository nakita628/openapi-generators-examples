import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const attributeUnassignSetJsonHandler = new Hono().post(
  '/attribute.unassign.set.json',
  sValidator('query', type({ id: 'string', attribute_set_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
