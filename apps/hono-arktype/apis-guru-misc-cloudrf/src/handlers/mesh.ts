import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const meshHandler = new Hono().get(
  '/mesh',
  sValidator('query', type({ network: 'string', name: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
