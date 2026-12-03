import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiHandler = new Hono().get(
  '/api/download/billing/invoices/:invoiceId',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoiceId: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
