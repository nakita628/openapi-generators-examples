import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { InvoiceRecipientPreflightSchema, InvoiceSubmissionSchema } from '../components'

export const invoiceSubmissionsHandler = new Hono()
  .post('/invoice_submissions', sValidator('json', InvoiceSubmissionSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/invoice_submissions/preflight',
    sValidator('json', InvoiceRecipientPreflightSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoice_submissions/:guid/evidence',
    sValidator('param', type({ guid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
