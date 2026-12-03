import { Hono } from 'hono'
import {
  getTransactionsHandler,
  postTransactionsHandler,
  getTransactionsTransactionIdHandler,
  patchTransactionsTransactionIdHandler,
  postTransactionsPreviewHandler,
  postTransactionsTransactionIdReviseHandler,
  getTransactionsTransactionIdInvoiceHandler,
} from '../routes'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    getTransactionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions',
    postTransactionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/:transaction_id',
    getTransactionsTransactionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/transactions/:transaction_id',
    patchTransactionsTransactionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/preview',
    postTransactionsPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/:transaction_id/revise',
    postTransactionsTransactionIdReviseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/:transaction_id/invoice',
    getTransactionsTransactionIdInvoiceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
