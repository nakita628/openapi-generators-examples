import { Elysia } from 'elysia'
import {
  AccountResourceSchema,
  AccountTypeEnumSchema,
  CashbackObjectSchema,
  GetAccountResponseSchema,
  HoldInfoObjectSchema,
  ListAccountsResponseSchema,
  ListTransactionsResponseSchema,
  MoneyObjectSchema,
  OwnershipTypeEnumSchema,
  RoundUpObjectSchema,
  TransactionResourceSchema,
  TransactionStatusEnumSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    AccountResource: AccountResourceSchema,
    AccountTypeEnum: AccountTypeEnumSchema,
    CashbackObject: CashbackObjectSchema,
    GetAccountResponse: GetAccountResponseSchema,
    HoldInfoObject: HoldInfoObjectSchema,
    ListAccountsResponse: ListAccountsResponseSchema,
    ListTransactionsResponse: ListTransactionsResponseSchema,
    MoneyObject: MoneyObjectSchema,
    OwnershipTypeEnum: OwnershipTypeEnumSchema,
    RoundUpObject: RoundUpObjectSchema,
    TransactionResource: TransactionResourceSchema,
    TransactionStatusEnum: TransactionStatusEnumSchema,
  })
  .get('/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.getAccountsQuery,
    response: { 200: 'ListAccountsResponse' },
    detail: {
      tags: ['Accounts'],
      summary: 'List accounts',
      description:
        'Retrieve a paginated list of all accounts for the currently\nauthenticated user. The returned list is paginated and can be scrolled\nby following the `prev` and `next` links where present.\n',
      operationId: 'getAccounts',
    },
  })
  .get('/accounts/:accountId/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountIdTransactionsParams,
    query: AccountsModel.getAccountsByAccountIdTransactionsQuery,
    response: { 200: 'ListTransactionsResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'List transactions by account',
      description:
        'Retrieve a list of all transactions for a specific account. The returned\nlist is [paginated](#pagination) and can be scrolled by following the\n`next` and `prev` links where present. To narrow the results to a\nspecific date range pass one or both of `filter[since]` and\n`filter[until]` in the query string. These filter parameters\n**should not** be used for pagination. Results are ordered newest first\nto oldest last.\n',
      operationId: 'getAccountsByAccountIdTransactions',
    },
  })
  .get('/accounts/:accountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountIdParams,
    response: { 200: 'GetAccountResponse' },
    detail: {
      tags: ['Accounts'],
      summary: 'Retrieve account',
      description: 'Retrieve a specific account by providing its unique identifier.\n',
      operationId: 'getAccountsByAccountId',
    },
  })
