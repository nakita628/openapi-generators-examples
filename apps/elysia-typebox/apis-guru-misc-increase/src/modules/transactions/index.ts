import { Elysia } from 'elysia'
import { ErrorSchema, TransactionSchema, TransactionListSchema } from '../../components/schemas'
import { TransactionsModel } from './model'

export const transactions = new Elysia()
  .model({
    Error: ErrorSchema,
    Transaction: TransactionSchema,
    TransactionList: TransactionListSchema,
  })
  .get('/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransactionsModel.list_transactionsQuery,
    response: { 200: 'TransactionList', default: 'Error' },
    detail: { tags: [], summary: 'List Transactions', operationId: 'list_transactions' },
  })
  .get('/transactions/:transaction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.retrieve_a_transactionParams,
    response: { 200: 'Transaction', default: 'Error' },
    detail: { tags: [], summary: 'Retrieve a Transaction', operationId: 'retrieve_a_transaction' },
  })
