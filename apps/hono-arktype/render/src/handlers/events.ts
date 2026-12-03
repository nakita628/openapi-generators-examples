import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eventsHandler = new Hono().get(
  '/events/:eventId',
  sValidator('param', type({ eventId: type('string').and(/^evt-[0-9a-z]{20}$/) })),
  (c) => { throw new Error('Not implemented') },
)
