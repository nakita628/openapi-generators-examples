import { Hono } from 'hono'
import {
  getInvoicesHandler,
  postInvoicesHandler,
  getInvoicesTemplatesHandler,
  getInvoicesIdHandler,
  putInvoicesIdHandler,
  putInvoicesIdCancelHandler,
  putInvoicesIdUncancelHandler,
} from '../routes'

export const invoicesHandler = new Hono()
  .get(
    '/invoices',
    getInvoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices',
    postInvoicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/templates',
    getInvoicesTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/:id',
    getInvoicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/invoices/:id',
    putInvoicesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/invoices/:id/cancel',
    putInvoicesIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/invoices/:id/uncancel',
    putInvoicesIdUncancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
