import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const attributeUpdateJsonHandler = new Hono().post(
  '/attribute.update.json',
  sValidator(
    'query',
    type({ id: 'string', name: 'string', 'store_id?': 'string', 'lang_id?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
