import { Hono } from 'hono'
import {
  getTransactionsHandler,
  postTransactionsTransactionIdReconcileHandler,
  getTransactionsTransactionIdHandler,
  postTransactionsTransactionIdRefundHandler,
  postTransactionsTransactionIdRecordRefundHandler,
  postTransactionsTransactionIdVoidHandler,
  postTransactionsCreateAuthorizationHandler,
  postTransactionsTransactionIdDeleteOfflineTransactionHandler,
} from '../routes'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    getTransactionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/:transaction-id/reconcile',
    postTransactionsTransactionIdReconcileHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/:transaction-id',
    getTransactionsTransactionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/:transaction-id/refund',
    postTransactionsTransactionIdRefundHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/:transaction-id/record_refund',
    postTransactionsTransactionIdRecordRefundHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/:transaction-id/void',
    postTransactionsTransactionIdVoidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/create_authorization',
    postTransactionsCreateAuthorizationHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/:transaction-id/delete_offline_transaction',
    postTransactionsTransactionIdDeleteOfflineTransactionHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
