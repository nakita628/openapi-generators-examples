import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoryFindJsonHandler = new Hono().get(
  '/category.find.json',
  sValidator(
    'query',
    type({
      find_value: 'string',
      'find_where?': 'string',
      'find_params?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
