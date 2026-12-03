import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const attributeInfoJsonHandler = new Hono().get(
  '/attribute.info.json',
  sValidator(
    'query',
    type({
      id: 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
