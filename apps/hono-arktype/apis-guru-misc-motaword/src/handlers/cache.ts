import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cacheHandler = new Hono().delete(
  '/cache/:key',
  sValidator('param', type({ key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
