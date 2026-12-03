import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const setClientApiKeyHandler = new Hono().get(
  '/setClientApiKey',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
