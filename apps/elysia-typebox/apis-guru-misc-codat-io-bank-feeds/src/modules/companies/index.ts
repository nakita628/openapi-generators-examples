import { Elysia } from 'elysia'
import {
  BankFeedAccountSchema,
  BankFeedAccountsSchema,
  BankTransactionsSchema,
  BankTransactionsResponseSchema,
  CreateBankTransactionsResponseSchema,
  DataTypeSchema,
  DateTimeSchema,
  HRefSchema,
  LinksSchema,
  PushOperationSchema,
  PushOptionSchema,
} from '../../components/schemas'
import { CompaniesModel } from './model'

export const companies = new Elysia()
  .model({
    BankFeedAccount: BankFeedAccountSchema,
    BankFeedAccounts: BankFeedAccountsSchema,
    BankTransactions: BankTransactionsSchema,
    BankTransactionsResponse: BankTransactionsResponseSchema,
    CreateBankTransactionsResponse: CreateBankTransactionsResponseSchema,
    DataType: DataTypeSchema,
    DateTime: DateTimeSchema,
    HRef: HRefSchema,
    Links: LinksSchema,
    PushOperation: PushOperationSchema,
    PushOption: PushOptionSchema,
  })
  .get(
    '/companies/:companyId/connections/:connectionId/connectionInfo/bankFeedAccounts',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getBankFeedsParams,
      response: { 200: 'BankFeedAccounts' },
      detail: {
        tags: ['Bank feed accounts'],
        summary: 'List bank feed bank accounts',
        description:
          'Get BankFeed BankAccounts for a single data source connected to a single company.',
        operationId: 'get-bank-feeds',
      },
    },
  )
  .put(
    '/companies/:companyId/connections/:connectionId/connectionInfo/bankFeedAccounts',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createBankFeedParams,
      body: 'BankFeedAccounts',
      response: { 200: 'BankFeedAccounts' },
      detail: {
        tags: ['Bank feed accounts'],
        summary: 'Create bank feed bank accounts',
        description:
          'Put BankFeed BankAccounts for a single data source connected to a single company.',
        operationId: 'create-bank-feed',
      },
    },
  )
  .patch(
    '/companies/:companyId/connections/:connectionId/connectionInfo/bankFeedAccounts/:accountId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.updateBankFeedParams,
      body: 'BankFeedAccount',
      response: { 200: 'BankFeedAccount' },
      detail: {
        tags: ['Bank feed accounts'],
        summary: 'Update bank feed bank account',
        description:
          'Update a single BankFeed BankAccount for a single data source connected to a single company.',
        operationId: 'update-bank-feed',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/bankAccounts/:accountId/bankTransactions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listBankAccountTransactionsParams,
      query: CompaniesModel.listBankAccountTransactionsQuery,
      response: { 200: 'BankTransactionsResponse' },
      detail: {
        tags: ['Bank account transactions'],
        summary: 'List bank transactions for bank account',
        description: 'Gets bank transactions for a given bank account ID',
        operationId: 'list-bank-account-transactions',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/options/bankAccounts/:accountId/bankTransactions',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getCreateBankAccountModelParams,
      response: { 200: 'PushOption' },
      detail: {
        tags: ['Bank account transactions'],
        summary: 'List push options for bank account bank transactions',
        description: 'Gets the options of pushing bank account transactions.',
        operationId: 'get-create-bank-account-model',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/bankAccounts/:accountId/bankTransactions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createBankTransactionsParams,
      query: CompaniesModel.createBankTransactionsQuery,
      body: 'BankTransactions',
      response: { 200: 'CreateBankTransactionsResponse' },
      detail: {
        tags: ['Bank account transactions'],
        summary: 'Create bank transactions',
        description:
          'Posts bank transactions to the accounting package for a given company.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bankTransactions) for integrations that support POST methods.',
        operationId: 'create-bank-transactions',
      },
    },
  )
