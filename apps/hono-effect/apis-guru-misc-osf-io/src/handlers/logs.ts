import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const logsHandler = new Hono().get(
  '/logs/:log_id/',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ log_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
