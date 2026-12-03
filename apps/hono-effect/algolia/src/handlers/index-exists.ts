import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const indexExistsHandler = new Hono().get(
  '/indexExists',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ indexName: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
