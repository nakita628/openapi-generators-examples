import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const resourcesJsonHandler = new Hono().get(
  '/resources.json',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
