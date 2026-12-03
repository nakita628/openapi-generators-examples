import { Elysia } from 'elysia'
import {
  CategorySchema,
  ErrorSchema,
  InstitutionSchema,
  TransactionSchema,
  TransactionAccountSchema,
} from '../../components/schemas'
import { TransactionAccountsModel } from './model'

export const transactionAccounts = new Elysia()
  .model({
    Category: CategorySchema,
    Error: ErrorSchema,
    Institution: InstitutionSchema,
    Transaction: TransactionSchema,
    TransactionAccount: TransactionAccountSchema,
  })
  .get('/transaction_accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionAccountsModel.getTransaction_accountsByIdParams,
    response: { 200: 'TransactionAccount', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Transaction Accounts'],
      summary: 'Get transaction account',
      description: 'Gets a transaction account by its ID.',
      operationId: 'getTransaction_accountsById',
    },
  })
  .put('/transaction_accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransactionAccountsModel.putTransaction_accountsByIdParams,
    body: TransactionAccountsModel.putTransaction_accountsByIdBody,
    response: { 200: 'TransactionAccount', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Transaction Accounts'],
      summary: 'Update transaction account',
      description: 'Updates the transaction account by its ID.',
      operationId: 'putTransaction_accountsById',
    },
  })
  .get('/transaction_accounts/:id/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TransactionAccountsModel.getTransaction_accountsByIdTransactionsParams,
    query: TransactionAccountsModel.getTransaction_accountsByIdTransactionsQuery,
    response: {
      200: TransactionAccountsModel.getTransaction_accountsByIdTransactionsResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'List transactions in transaction account',
      description: 'Lists transactions belonging to a transaction account by its ID.',
      operationId: 'getTransaction_accountsByIdTransactions',
    },
  })
  .post('/transaction_accounts/:id/transactions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransactionAccountsModel.postTransaction_accountsByIdTransactionsParams,
    body: TransactionAccountsModel.postTransaction_accountsByIdTransactionsBody,
    response: { 201: 'Transaction', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Transactions'],
      summary: 'Create a transaction in transaction account',
      description: 'Creates a transaction in a transaction account by its ID.',
      operationId: 'postTransaction_accountsByIdTransactions',
    },
  })
