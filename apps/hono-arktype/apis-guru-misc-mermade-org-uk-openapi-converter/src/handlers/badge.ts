import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const badgeHandler = new Hono().get(
  '/badge',
  sValidator('query', type({ url: 'string.url' })),
  (c) => { throw new Error('Not implemented') },
)
