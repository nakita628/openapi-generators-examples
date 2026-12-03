import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const bulkLookupHandler = new Hono().get(
  '/BulkLookup',
  sValidator(
    'query',
    type({
      key: 'string',
      ips: 'string',
      'params?': 'string',
      'lang?': 'string',
      'format?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
