import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eventsHandler = new Hono().get(
  '/events/:eventId',
  sValidator('param', type({ eventId: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
