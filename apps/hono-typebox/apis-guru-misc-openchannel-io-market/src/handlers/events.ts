import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const eventsHandler = new Hono().get(
  '/events/:eventId',
  tbValidator('param', Type.Object({ eventId: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
