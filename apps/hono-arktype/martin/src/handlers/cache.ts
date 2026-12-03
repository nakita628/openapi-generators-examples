import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cacheHandler = new Hono().delete(
  '/cache/:source_id',
  sValidator('param', type({ source_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
