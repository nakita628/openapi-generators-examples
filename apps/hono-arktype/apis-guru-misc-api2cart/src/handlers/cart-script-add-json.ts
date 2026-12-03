import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cartScriptAddJsonHandler = new Hono().post(
  '/cart.script.add.json',
  sValidator(
    'query',
    type({
      'name?': 'string',
      'description?': 'string',
      'html?': 'string',
      'src?': 'string',
      'load_method?': 'string',
      'scope?': 'string',
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
