import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountBalanceSchema,
  AccountBalancesSchema,
  AccountTypeSchema,
  AccountsSchema,
  DateTimeSchema,
  HRefSchema,
  LinksSchema,
  ModifiedDateSchema,
  ModifiedDatesSchema,
  PagingInfoSchema,
  SourceModifiedDateSchema,
  TransactionSchema,
  TransactionCategoriesSchema,
  TransactionCategorySchema,
  TransactionsSchema,
} from '../../components/schemas'
import { CompaniesModel } from './model'

export const companies = new Elysia()
  .model({
    Account: AccountSchema,
    AccountBalance: AccountBalanceSchema,
    AccountBalances: AccountBalancesSchema,
    AccountType: AccountTypeSchema,
    Accounts: AccountsSchema,
    DateTime: DateTimeSchema,
    HRef: HRefSchema,
    Links: LinksSchema,
    ModifiedDate: ModifiedDateSchema,
    ModifiedDates: ModifiedDatesSchema,
    PagingInfo: PagingInfoSchema,
    SourceModifiedDate: SourceModifiedDateSchema,
    Transaction: TransactionSchema,
    TransactionCategories: TransactionCategoriesSchema,
    TransactionCategory: TransactionCategorySchema,
    Transactions: TransactionsSchema,
  })
  .get(
    '/companies/:companyId/connections/:connectionId/data/banking-accountBalances',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listAccountBalancesParams,
      query: CompaniesModel.listAccountBalancesQuery,
      response: { 200: 'AccountBalances' },
      detail: {
        tags: ['Account balances'],
        summary: 'List account balances',
        description:
          'Gets a list of balances for a bank account including end-of-day batch balance or running balances per transaction.',
        operationId: 'list-account-balances',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/banking-accounts',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listAccountsParams,
      query: CompaniesModel.listAccountsQuery,
      response: { 200: 'Accounts' },
      detail: {
        tags: ['Accounts'],
        summary: 'List accounts',
        description:
          'Gets a list of all bank accounts of the SMB, with rich data like balances, account numbers and institutions holdingthe accounts.',
        operationId: 'list-accounts',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/banking-accounts/:accountId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getAccountParams,
      response: { 200: 'Account' },
      detail: {
        tags: ['Accounts'],
        summary: 'Get account',
        description: 'Gets a specified bank account for a given company',
        operationId: 'get-account',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/banking-transactionCategories',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listTransactionCategoriesParams,
      query: CompaniesModel.listTransactionCategoriesQuery,
      response: { 200: 'TransactionCategories' },
      detail: {
        tags: ['Transaction categories'],
        summary: 'List all transaction categories',
        description:
          'Gets a list of hierarchical categories associated with a transaction for greater contextual meaning to transactionactivity.',
        operationId: 'list-transaction-categories',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/banking-transactionCategories/:transactionCategoryId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getTransactionCategoryParams,
      response: { 200: 'TransactionCategory' },
      detail: {
        tags: ['Transaction categories'],
        summary: 'Get transaction category',
        description: 'Gets a specified bank transaction category for a given company',
        operationId: 'get-transaction-category',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/banking-transactions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listTransactionsParams,
      query: CompaniesModel.listTransactionsQuery,
      response: { 200: 'Transactions' },
      detail: {
        tags: ['Transactions'],
        summary: 'List transactions',
        description: 'Gets a list of transactions incurred by a bank account.',
        operationId: 'list-transactions',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/banking-transactions/:transactionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getTransactionParams,
      response: { 200: 'Transaction' },
      detail: {
        tags: ['Transactions'],
        summary: 'Get bank transaction',
        description: 'Gets a specified bank transaction for a given company',
        operationId: 'get-transaction',
      },
    },
  )
  .get('/companies/:companyId/data/banking-transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listBankTransactionsParams,
    query: CompaniesModel.listBankTransactionsQuery,
    response: { 200: 'Transactions' },
    detail: {
      tags: ['Transactions'],
      summary: 'List banking transactions',
      description: 'Gets a list of transactions incurred by a company across all bank accounts.',
      operationId: 'list-bank-transactions',
    },
  })
