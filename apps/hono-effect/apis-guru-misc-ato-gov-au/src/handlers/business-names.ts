import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const businessNamesHandler = new Hono().get(
  '/business-names',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
