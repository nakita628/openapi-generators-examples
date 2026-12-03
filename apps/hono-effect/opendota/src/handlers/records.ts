import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const recordsHandler = new Hono().get(
  '/records/:field',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ field: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
