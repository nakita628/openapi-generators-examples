import { Hono } from 'hono'
import { getEinvoicesHandler, getEinvoicesEinvoiceIdHandler } from '../routes'

export const einvoicesHandler = new Hono()
  .get(
    '/einvoices',
    getEinvoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/einvoices/:einvoice-id',
    getEinvoicesEinvoiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
