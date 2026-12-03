import { Elysia } from 'elysia'
import {
  DeclinedTransactionSchema,
  DeclinedTransactionListSchema,
  ErrorSchema,
} from '../../components/schemas'
import { DeclinedTransactionsModel } from './model'

export const declinedTransactions = new Elysia()
  .model({
    DeclinedTransaction: DeclinedTransactionSchema,
    DeclinedTransactionList: DeclinedTransactionListSchema,
    Error: ErrorSchema,
  })
  .get('/declined_transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeclinedTransactionsModel.list_declined_transactionsQuery,
    response: { 200: 'DeclinedTransactionList', default: 'Error' },
    detail: {
      tags: [],
      summary: 'List Declined Transactions',
      operationId: 'list_declined_transactions',
    },
  })
  .get('/declined_transactions/:declined_transaction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeclinedTransactionsModel.retrieve_a_declined_transactionParams,
    response: { 200: 'DeclinedTransaction', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve a Declined Transaction',
      operationId: 'retrieve_a_declined_transaction',
    },
  })
