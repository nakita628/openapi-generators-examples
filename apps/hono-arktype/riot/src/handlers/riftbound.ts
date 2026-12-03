import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const riftboundHandler = new Hono().get(
  '/riftbound/content/v1/contents',
  sValidator('query', type({ 'locale?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
