import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InvoiceRecipientPreflightSchema, InvoiceSubmissionSchema } from '../components'

export const invoiceSubmissionsHandler = new Hono()
  .post(
    '/invoice_submissions',
    sValidator('json', Schema.toStandardSchemaV1(InvoiceSubmissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_submissions/preflight',
    sValidator('json', Schema.toStandardSchemaV1(InvoiceRecipientPreflightSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoice_submissions/:guid/evidence',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
