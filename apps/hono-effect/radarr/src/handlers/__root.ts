import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
