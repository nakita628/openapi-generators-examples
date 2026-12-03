import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PayslipLinesSchema } from '../components'

export const payslipHandler = new Hono()
  .get(
    '/Payslip/:PayslipID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PayslipID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Payslip/:PayslipID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PayslipID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(PayslipLinesSchema))),
    (c) => { throw new Error('Not implemented') },
  )
