import { Hono } from 'hono'
import { getInvoicingHandler } from '../routes'

export const invoicingHandler = new Hono().get(
  '/invoicing',
  getInvoicingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
