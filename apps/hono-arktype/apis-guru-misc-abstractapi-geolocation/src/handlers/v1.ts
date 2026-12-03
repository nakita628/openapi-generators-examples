import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono().get(
  '/v1/',
  sValidator('query', type({ api_key: 'string', 'ip_address?': 'string', 'fields?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
