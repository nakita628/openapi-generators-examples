import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const eventIdsHandler = new Hono().get(
  '/event_ids',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
