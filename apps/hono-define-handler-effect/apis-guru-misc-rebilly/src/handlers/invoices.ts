import { Hono } from 'hono'
import {
  getInvoicesHandler,
  postInvoicesHandler,
  getInvoicesIdHandler,
  putInvoicesIdHandler,
  postInvoicesIdAbandonHandler,
  postInvoicesIdIssueHandler,
  getInvoicesIdItemsHandler,
  postInvoicesIdItemsHandler,
  postInvoicesIdRecalculateHandler,
  postInvoicesIdReissueHandler,
  getInvoicesIdTimelineHandler,
  postInvoicesIdTimelineHandler,
  getInvoicesIdTimelineMessageIdHandler,
  deleteInvoicesIdTimelineMessageIdHandler,
  postInvoicesIdTransactionHandler,
  getInvoicesIdTransactionAllocationsHandler,
  postInvoicesIdVoidHandler,
} from '../routes'

export const invoicesHandler = new Hono()
  .get(
    '/invoices',
    getInvoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices',
    postInvoicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/:id',
    getInvoicesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/invoices/:id',
    putInvoicesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:id/abandon',
    postInvoicesIdAbandonHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:id/issue',
    postInvoicesIdIssueHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/:id/items',
    getInvoicesIdItemsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:id/items',
    postInvoicesIdItemsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:id/recalculate',
    postInvoicesIdRecalculateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:id/reissue',
    postInvoicesIdReissueHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/:id/timeline',
    getInvoicesIdTimelineHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:id/timeline',
    postInvoicesIdTimelineHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/:id/timeline/:messageId',
    getInvoicesIdTimelineMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/invoices/:id/timeline/:messageId',
    deleteInvoicesIdTimelineMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:id/transaction',
    postInvoicesIdTransactionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/:id/transaction-allocations',
    getInvoicesIdTransactionAllocationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:id/void',
    postInvoicesIdVoidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
