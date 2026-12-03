import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const taxClassInfoJsonHandler = new Hono().get(
  '/tax.class.info.json',
  sValidator(
    'query',
    type({
      tax_class_id: 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
