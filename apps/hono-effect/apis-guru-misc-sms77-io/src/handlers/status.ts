import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const statusHandler = new Hono().get(
  '/status',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ msg_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
