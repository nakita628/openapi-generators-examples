import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AccessTokenSchema,
  AccountBalanceSchema,
  AccountBaseSchema,
  AccountSubtypeSchema,
  AccountTypeSchema,
  HoldingSchema,
  InvestmentHoldingsGetRequestOptionsSchema,
  InvestmentTransactionSchema,
  InvestmentTransactionSubtypeSchema,
  InvestmentTransactionTypeSchema,
  InvestmentsHoldingsGetRequestSchema,
  InvestmentsHoldingsGetResponseSchema,
  InvestmentsTransactionsGetRequestSchema,
  InvestmentsTransactionsGetRequestOptionsSchema,
  InvestmentsTransactionsGetResponseSchema,
  ItemSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  ProductsSchema,
  RequestIDSchema,
  SecuritySchema,
} from '../../components/schemas'
import { InvestmentsModel } from './model'

export const investments = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AccessToken: AccessTokenSchema,
    AccountBalance: AccountBalanceSchema,
    AccountBase: AccountBaseSchema,
    AccountSubtype: AccountSubtypeSchema,
    AccountType: AccountTypeSchema,
    Holding: HoldingSchema,
    InvestmentHoldingsGetRequestOptions: InvestmentHoldingsGetRequestOptionsSchema,
    InvestmentTransaction: InvestmentTransactionSchema,
    InvestmentTransactionSubtype: InvestmentTransactionSubtypeSchema,
    InvestmentTransactionType: InvestmentTransactionTypeSchema,
    InvestmentsHoldingsGetRequest: InvestmentsHoldingsGetRequestSchema,
    InvestmentsHoldingsGetResponse: InvestmentsHoldingsGetResponseSchema,
    InvestmentsTransactionsGetRequest: InvestmentsTransactionsGetRequestSchema,
    InvestmentsTransactionsGetRequestOptions: InvestmentsTransactionsGetRequestOptionsSchema,
    InvestmentsTransactionsGetResponse: InvestmentsTransactionsGetResponseSchema,
    Item: ItemSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    Products: ProductsSchema,
    RequestID: RequestIDSchema,
    Security: SecuritySchema,
  })
  .post('/investments/holdings/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InvestmentsHoldingsGetRequest',
    response: { 200: 'InvestmentsHoldingsGetResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Get Investment holdings',
      description:
        'The `/investments/holdings/get` endpoint allows developers to receive user-authorized stock position data for `investment`-type accounts.',
      operationId: 'investmentsHoldingsGet',
    },
  })
  .post('/investments/transactions/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InvestmentsTransactionsGetRequest',
    response: { 200: 'InvestmentsTransactionsGetResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Get investment transactions',
      description:
        'The `/investments/transactions/get` endpoint allows developers to retrieve up to 24 months of user-authorized transaction data for investment accounts.\n\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.\n\nDue to the potentially large number of investment transactions associated with an Item, results are paginated. Manipulate the count and offset parameters in conjunction with the `total_investment_transactions` response body field to fetch all available investment transactions.\n\nNote that Investments does not have a webhook to indicate when initial transaction data has loaded. Instead, if transactions data is not ready when `/investments/transactions/get` is first called, Plaid will wait for the data. For this reason, calling `/investments/transactions/get` immediately after Link may take up to one to two minutes to return.',
      operationId: 'investmentsTransactionsGet',
    },
  })
