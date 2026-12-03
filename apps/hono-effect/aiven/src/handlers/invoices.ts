import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const invoicesHandler = new Hono().get(
  '/invoices/:invoice_number',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice_number: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
