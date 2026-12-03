import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const aiHandler = new Hono().get(
  '/ai/news',
  sValidator('query', type({ 'query?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
