import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const goHandler = new Hono().get(
  '/go/:guid',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
