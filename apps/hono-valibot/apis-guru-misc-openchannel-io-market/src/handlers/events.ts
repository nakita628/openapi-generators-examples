import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const eventsHandler = new Hono().get(
  '/events/:eventId',
  sValidator('param', v.object({ eventId: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
