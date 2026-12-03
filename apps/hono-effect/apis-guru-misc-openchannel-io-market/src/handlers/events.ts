import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const eventsHandler = new Hono().get(
  '/events/:eventId',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
