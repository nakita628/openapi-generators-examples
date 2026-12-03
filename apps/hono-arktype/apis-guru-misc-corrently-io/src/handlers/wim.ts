import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const wimHandler = new Hono().get(
  '/wim/status',
  sValidator('query', type({ 'vid?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
