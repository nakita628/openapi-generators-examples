import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const countryHandler = new Hono().get(
  '/country/:countryCode/sales_tax_jurisdiction',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ countryCode: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
