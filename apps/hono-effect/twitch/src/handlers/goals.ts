import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const goalsHandler = new Hono().get(
  '/goals',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
