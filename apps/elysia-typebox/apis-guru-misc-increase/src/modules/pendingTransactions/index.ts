import { Elysia } from 'elysia'
import {
  ErrorSchema,
  PendingTransactionSchema,
  PendingTransactionListSchema,
} from '../../components/schemas'
import { PendingTransactionsModel } from './model'

export const pendingTransactions = new Elysia()
  .model({
    Error: ErrorSchema,
    PendingTransaction: PendingTransactionSchema,
    PendingTransactionList: PendingTransactionListSchema,
  })
  .get('/pending_transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: PendingTransactionsModel.list_pending_transactionsQuery,
    response: { 200: 'PendingTransactionList', default: 'Error' },
    detail: {
      tags: [],
      summary: 'List Pending Transactions',
      operationId: 'list_pending_transactions',
    },
  })
  .get('/pending_transactions/:pending_transaction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PendingTransactionsModel.retrieve_a_pending_transactionParams,
    response: { 200: 'PendingTransaction', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve a Pending Transaction',
      operationId: 'retrieve_a_pending_transaction',
    },
  })
