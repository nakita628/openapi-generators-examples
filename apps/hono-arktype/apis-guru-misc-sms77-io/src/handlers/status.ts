import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const statusHandler = new Hono().get(
  '/status',
  sValidator('query', type({ msg_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
