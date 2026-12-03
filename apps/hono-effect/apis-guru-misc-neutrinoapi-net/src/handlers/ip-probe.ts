import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const ipProbeHandler = new Hono().get(
  '/ip-probe',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ip: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
