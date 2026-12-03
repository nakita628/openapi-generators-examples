import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const helloHandler = new Hono().get(
  '/hello',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
