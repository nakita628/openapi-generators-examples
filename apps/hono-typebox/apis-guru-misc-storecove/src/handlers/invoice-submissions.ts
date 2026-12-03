import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { InvoiceRecipientPreflightSchema, InvoiceSubmissionSchema } from '../components'

export const invoiceSubmissionsHandler = new Hono()
  .post('/invoice_submissions', tbValidator('json', InvoiceSubmissionSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/invoice_submissions/preflight',
    tbValidator('json', InvoiceRecipientPreflightSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoice_submissions/:guid/evidence',
    tbValidator('param', Type.Object({ guid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
