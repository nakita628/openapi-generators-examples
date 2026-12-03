import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dagSourcesHandler = new Hono().get(
  '/dagSources/:file_token',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
