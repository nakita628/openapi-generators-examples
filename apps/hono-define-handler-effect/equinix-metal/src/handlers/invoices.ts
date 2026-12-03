import { Hono } from 'hono'
import { getInvoicesIdHandler } from '../routes'

export const invoicesHandler = new Hono().get(
  '/invoices/:id',
  getInvoicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
