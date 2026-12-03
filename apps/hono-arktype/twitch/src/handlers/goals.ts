import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const goalsHandler = new Hono().get(
  '/goals',
  sValidator('query', type({ broadcaster_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
