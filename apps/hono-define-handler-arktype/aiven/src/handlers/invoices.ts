import { Hono } from 'hono'
import { getInvoicesInvoiceNumberHandler } from '../routes'

export const invoicesHandler = new Hono().get(
  '/invoices/:invoice_number',
  getInvoicesInvoiceNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
