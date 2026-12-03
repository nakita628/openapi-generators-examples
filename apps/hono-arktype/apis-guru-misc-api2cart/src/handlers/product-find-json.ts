import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productFindJsonHandler = new Hono().get(
  '/product.find.json',
  sValidator(
    'query',
    type({
      find_value: 'string',
      'find_where?': 'string',
      'find_params?': 'string',
      'find_what?': 'string',
      'lang_id?': 'string',
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
