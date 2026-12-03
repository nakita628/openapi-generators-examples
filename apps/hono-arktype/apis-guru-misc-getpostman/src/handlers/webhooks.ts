import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const webhooksHandler = new Hono().post(
  '/webhooks',
  sValidator('query', type({ 'workspace?': 'string' })),
  sValidator('json', type({ 'webhook?': type({ 'collection?': 'string', 'name?': 'string' }) })),
  (c) => { throw new Error('Not implemented') },
)
