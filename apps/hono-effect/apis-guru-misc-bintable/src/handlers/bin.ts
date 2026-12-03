import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const binHandler = new Hono().get(
  '/:bin',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bin: Schema.String }))),
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
