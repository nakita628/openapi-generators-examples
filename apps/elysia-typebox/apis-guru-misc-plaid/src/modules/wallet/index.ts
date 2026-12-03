import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  NumbersIBANSchema,
  NumbersInternationalIBANSchema,
  RecipientBACSSchema,
  RequestIDSchema,
  WalletSchema,
  WalletBalanceSchema,
  WalletCreateRequestSchema,
  WalletCreateResponseSchema,
  WalletGetRequestSchema,
  WalletGetResponseSchema,
  WalletISOCurrencyCodeSchema,
  WalletListRequestSchema,
  WalletListResponseSchema,
  WalletNumbersSchema,
  WalletStatusSchema,
  WalletTransactionSchema,
  WalletTransactionAmountSchema,
  WalletTransactionCounterpartySchema,
  WalletTransactionCounterpartyBACSSchema,
  WalletTransactionCounterpartyInternationalSchema,
  WalletTransactionCounterpartyNumbersSchema,
  WalletTransactionExecuteRequestSchema,
  WalletTransactionExecuteResponseSchema,
  WalletTransactionGetRequestSchema,
  WalletTransactionGetResponseSchema,
  WalletTransactionIdempotencyKeySchema,
  WalletTransactionListRequestSchema,
  WalletTransactionListRequestOptionsSchema,
  WalletTransactionListResponseSchema,
  WalletTransactionStatusSchema,
} from '../../components/schemas'
import { WalletModel } from './model'

export const wallet = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    NumbersIBAN: NumbersIBANSchema,
    NumbersInternationalIBAN: NumbersInternationalIBANSchema,
    RecipientBACS: RecipientBACSSchema,
    RequestID: RequestIDSchema,
    Wallet: WalletSchema,
    WalletBalance: WalletBalanceSchema,
    WalletCreateRequest: WalletCreateRequestSchema,
    WalletCreateResponse: WalletCreateResponseSchema,
    WalletGetRequest: WalletGetRequestSchema,
    WalletGetResponse: WalletGetResponseSchema,
    WalletISOCurrencyCode: WalletISOCurrencyCodeSchema,
    WalletListRequest: WalletListRequestSchema,
    WalletListResponse: WalletListResponseSchema,
    WalletNumbers: WalletNumbersSchema,
    WalletStatus: WalletStatusSchema,
    WalletTransaction: WalletTransactionSchema,
    WalletTransactionAmount: WalletTransactionAmountSchema,
    WalletTransactionCounterparty: WalletTransactionCounterpartySchema,
    WalletTransactionCounterpartyBACS: WalletTransactionCounterpartyBACSSchema,
    WalletTransactionCounterpartyInternational: WalletTransactionCounterpartyInternationalSchema,
    WalletTransactionCounterpartyNumbers: WalletTransactionCounterpartyNumbersSchema,
    WalletTransactionExecuteRequest: WalletTransactionExecuteRequestSchema,
    WalletTransactionExecuteResponse: WalletTransactionExecuteResponseSchema,
    WalletTransactionGetRequest: WalletTransactionGetRequestSchema,
    WalletTransactionGetResponse: WalletTransactionGetResponseSchema,
    WalletTransactionIdempotencyKey: WalletTransactionIdempotencyKeySchema,
    WalletTransactionListRequest: WalletTransactionListRequestSchema,
    WalletTransactionListRequestOptions: WalletTransactionListRequestOptionsSchema,
    WalletTransactionListResponse: WalletTransactionListResponseSchema,
    WalletTransactionStatus: WalletTransactionStatusSchema,
  })
  .post('/wallet/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WalletCreateRequest',
    response: { 200: 'WalletCreateResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Create an e-wallet',
      description: 'Create an e-wallet. The response is the newly created e-wallet object.',
      operationId: 'walletCreate',
    },
  })
  .post('/wallet/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WalletGetRequest',
    response: { 200: 'WalletGetResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Fetch an e-wallet',
      description: 'Fetch an e-wallet. The response includes the current balance.',
      operationId: 'walletGet',
    },
  })
  .post('/wallet/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WalletListRequest',
    response: { 200: 'WalletListResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Fetch a list of e-wallets',
      description: 'This endpoint lists all e-wallets in descending order of creation.',
      operationId: 'walletList',
    },
  })
  .post('/wallet/transaction/execute', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WalletTransactionExecuteRequest',
    response: { 200: 'WalletTransactionExecuteResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Execute a transaction using an e-wallet',
      description:
        'Execute a transaction using the specified e-wallet.\nSpecify the e-wallet to debit from, the counterparty to credit to, the idempotency key to prevent duplicate transactions, the amount and reference for the transaction.\nTransactions will settle in seconds to several days, depending on the underlying payment rail.',
      operationId: 'walletTransactionExecute',
    },
  })
  .post('/wallet/transaction/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WalletTransactionGetRequest',
    response: { 200: 'WalletTransactionGetResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Fetch an e-wallet transaction',
      description: 'Fetch a specific e-wallet transaction',
      operationId: 'walletTransactionGet',
    },
  })
  .post('/wallet/transaction/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WalletTransactionListRequest',
    response: { 200: 'WalletTransactionListResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'List e-wallet transactions',
      description:
        'This endpoint lists the latest transactions of the specified e-wallet. Transactions are returned in descending order by the `created_at` time.',
      operationId: 'walletTransactionList',
    },
  })
