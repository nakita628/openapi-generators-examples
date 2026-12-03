import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ guid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
