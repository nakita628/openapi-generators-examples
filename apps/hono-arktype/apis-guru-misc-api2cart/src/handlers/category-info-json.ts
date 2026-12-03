import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoryInfoJsonHandler = new Hono().get(
  '/category.info.json',
  sValidator(
    'query',
    type({
      id: 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
