import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const assetsHandler = new Hono().get(
  '/assets',
  sValidator('query', type({ window: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
