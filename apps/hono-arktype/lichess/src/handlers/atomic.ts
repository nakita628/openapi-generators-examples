import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const atomicHandler = new Hono().get(
  '/atomic',
  sValidator('query', type({ fen: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
