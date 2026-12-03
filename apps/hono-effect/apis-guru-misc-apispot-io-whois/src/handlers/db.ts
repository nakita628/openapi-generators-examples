import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dbHandler = new Hono().get(
  '/db',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
