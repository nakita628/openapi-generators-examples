import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const etagHandler = new Hono().get(
  '/etag/:etag',
  sValidator('param', type({ etag: 'string' })),
  sValidator('header', type({ 'if-none-match?': 'string', 'if-match?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
