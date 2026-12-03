import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const attributeUnassignGroupJsonHandler = new Hono().post(
  '/attribute.unassign.group.json',
  sValidator('query', type({ id: 'string', group_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
