import { Hono } from 'hono'
import { getInvoicesHandler, getInvoicesIdHandler } from '../routes'

export const invoicesHandler = new Hono()
  .get(
    '/invoices',
    getInvoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/:id',
    getInvoicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
