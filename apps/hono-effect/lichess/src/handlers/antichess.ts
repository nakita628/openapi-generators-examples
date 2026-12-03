import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const antichessHandler = new Hono().get(
  '/antichess',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ fen: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
