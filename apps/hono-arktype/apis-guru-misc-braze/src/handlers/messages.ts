import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const messagesHandler = new Hono().get(
  '/messages/scheduled_broadcasts',
  sValidator('query', type({ 'end_time?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
