import { Hono } from 'hono'
import { getApiDownloadBillingInvoicesInvoiceIdHandler } from '../routes'

export const apiHandler = new Hono().get(
  '/api/download/billing/invoices/:invoiceId',
  getApiDownloadBillingInvoicesInvoiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
