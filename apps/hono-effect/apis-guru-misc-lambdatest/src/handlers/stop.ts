import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const stopHandler = new Hono().put(
  '/stop/:test_id',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ test_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
