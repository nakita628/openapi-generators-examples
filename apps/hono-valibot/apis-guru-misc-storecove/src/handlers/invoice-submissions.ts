import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'param',
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
