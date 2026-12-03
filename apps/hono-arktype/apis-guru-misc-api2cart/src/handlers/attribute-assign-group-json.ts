import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const attributeAssignGroupJsonHandler = new Hono().post(
  '/attribute.assign.group.json',
  sValidator('query', type({ id: 'string', group_id: 'string', 'attribute_set_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
