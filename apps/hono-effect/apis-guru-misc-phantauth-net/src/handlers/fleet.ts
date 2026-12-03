import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const fleetHandler = new Hono().get(
  '/fleet/:fleetname',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fleetname: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
