import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ipLookupHandler = new Hono().get(
  '/IPLookup',
  sValidator(
    'query',
    type({
      key: 'string',
      ip: 'string',
      'params?': 'string',
      'lang?': 'string',
      'format?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
