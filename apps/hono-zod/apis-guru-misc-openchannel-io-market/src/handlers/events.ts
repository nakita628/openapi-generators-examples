import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventsHandler = new Hono().get(
  '/events/:eventId',
  sValidator('param', z.object({ eventId: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
