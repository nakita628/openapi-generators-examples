import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const batchHandler = new Hono().get(
  '/batch',
  sValidator('query', type({ urls: 'string', key: 'string', token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
