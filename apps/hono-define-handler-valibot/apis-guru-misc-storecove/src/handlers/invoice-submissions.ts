import { Hono } from 'hono'
import {
  postInvoiceSubmissionsHandler,
  postInvoiceSubmissionsPreflightHandler,
  getInvoiceSubmissionsGuidEvidenceHandler,
} from '../routes'

export const invoiceSubmissionsHandler = new Hono()
  .post(
    '/invoice_submissions',
    postInvoiceSubmissionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoice_submissions/preflight',
    postInvoiceSubmissionsPreflightHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoice_submissions/:guid/evidence',
    getInvoiceSubmissionsGuidEvidenceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
