import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  CategorySchema,
  ErrorSchema,
  InstitutionSchema,
  ScenarioSchema,
  TransactionSchema,
  TransactionAccountSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    Account: AccountSchema,
    Category: CategorySchema,
    Error: ErrorSchema,
    Institution: InstitutionSchema,
    Scenario: ScenarioSchema,
    Transaction: TransactionSchema,
    TransactionAccount: TransactionAccountSchema,
  })
  .get('/accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByIdParams,
    response: { 200: 'Account', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Accounts'],
      summary: 'Get account',
      description: 'Gets an account by its ID.',
      operationId: 'getAccountsById',
    },
  })
  .put('/accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.putAccountsByIdParams,
    body: AccountsModel.putAccountsByIdBody,
    response: { 200: 'Account', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Accounts'],
      summary: 'Update account',
      description: 'Updates and returns an account by its ID.',
      operationId: 'putAccountsById',
    },
  })
  .delete('/accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.deleteAccountsByIdParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Accounts'],
      summary: 'Delete account',
      description:
        'Deletes an account and all its data by ID, optionally merge scenarios into another account.',
      operationId: 'deleteAccountsById',
    },
  })
  .get('/accounts/:id/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByIdTransactionsParams,
    query: AccountsModel.getAccountsByIdTransactionsQuery,
    response: {
      200: AccountsModel.getAccountsByIdTransactionsResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'List transactions in account',
      description: 'Lists transactions belonging to an account by its ID.',
      operationId: 'getAccountsByIdTransactions',
    },
  })
