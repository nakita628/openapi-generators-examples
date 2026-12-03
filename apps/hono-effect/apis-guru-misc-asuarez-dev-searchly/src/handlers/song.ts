import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const songHandler = new Hono().get(
  '/song/search',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
