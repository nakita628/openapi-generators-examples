import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const latestHandler = new Hono().get(
  '/latest/:base_currency',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ base_currency: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
