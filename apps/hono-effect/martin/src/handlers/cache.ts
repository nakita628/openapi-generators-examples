import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const cacheHandler = new Hono().delete(
  '/cache/:source_id',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ source_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
