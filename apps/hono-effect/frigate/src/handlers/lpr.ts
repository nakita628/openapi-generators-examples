import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const lprHandler = new Hono().put(
  '/lpr/reprocess',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
