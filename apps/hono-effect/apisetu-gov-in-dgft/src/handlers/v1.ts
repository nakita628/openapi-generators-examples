import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v1Handler = new Hono().get(
  '/v1/iec/:iec',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ iec: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
