import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  WalletCreateRequestSchema,
  WalletCreateResponseSchema,
  WalletGetRequestSchema,
  WalletGetResponseSchema,
  WalletListRequestSchema,
  WalletListResponseSchema,
  WalletTransactionExecuteRequestSchema,
  WalletTransactionExecuteResponseSchema,
  WalletTransactionGetRequestSchema,
  WalletTransactionGetResponseSchema,
  WalletTransactionListRequestSchema,
  WalletTransactionListResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const walletHandler = new Hono()
  .post(
    '/wallet/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create an e-wallet',
      externalDocs: { url: '/api/products/virtual-accounts/#walletcreate' },
      operationId: 'walletCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WalletCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                    recipient_id: 'recipient-id-production-9b6b4679-914b-445b-9450-efbdb80296f6',
                    balance: { iso_currency_code: 'GBP', current: 123.12, available: 100.96 },
                    request_id: '4zlKapIkTm8p5KM',
                    numbers: { bacs: { account: '12345678', sort_code: '123456' } },
                    status: 'ACTIVE',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description: 'Create an e-wallet. The response is the newly created e-wallet object.',
    }),
    validator('json', toStandardSchemaV1(WalletCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Fetch an e-wallet',
      externalDocs: { url: '/api/products/virtual-accounts/#walletget' },
      operationId: 'walletGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WalletGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                    recipient_id: 'recipient-id-production-9b6b4679-914b-445b-9450-efbdb80296f6',
                    balance: { iso_currency_code: 'GBP', current: 123.12, available: 100.96 },
                    request_id: '4zlKapIkTm8p5KM',
                    numbers: {
                      bacs: { account: '12345678', sort_code: '123456' },
                      international: { iban: 'GB33BUKB20201555555555', bic: 'BUKBGB22' },
                    },
                    status: 'ACTIVE',
                  },
                },
                'example-2': {
                  value: {
                    wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                    recipient_id: 'recipient-id-production-9b6b4679-914b-445b-9450-efbdb80296f6',
                    balance: { iso_currency_code: 'EUR', current: 123.12, available: 100.96 },
                    request_id: '4zlKapIkTm8p5KM',
                    numbers: { international: { iban: 'NL91ABNA0417164300', bic: 'ABNANL2A' } },
                    status: 'ACTIVE',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description: 'Fetch an e-wallet. The response includes the current balance.',
    }),
    validator('json', toStandardSchemaV1(WalletGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/list',
    describeRoute({
      tags: ['plaid'],
      summary: 'Fetch a list of e-wallets',
      externalDocs: { url: '/api/products/virtual-accounts/#walletlist' },
      operationId: 'walletList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WalletListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    wallets: [
                      {
                        wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                        recipient_id:
                          'recipient-id-production-9b6b4679-914b-445b-9450-efbdb80296f6',
                        balance: { iso_currency_code: 'GBP', current: 123.12, available: 100.96 },
                        numbers: { bacs: { account: '12345678', sort_code: '123456' } },
                        status: 'ACTIVE',
                      },
                      {
                        wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a999',
                        recipient_id:
                          'recipient-id-production-9b6b4679-914b-445b-9450-efbdb80296f7',
                        balance: { iso_currency_code: 'EUR', current: 456.78, available: 100.96 },
                        numbers: {
                          international: { iban: 'GB22HBUK40221241555626', bic: 'HBUKGB4B' },
                        },
                        status: 'ACTIVE',
                      },
                    ],
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description: 'This endpoint lists all e-wallets in descending order of creation.',
    }),
    validator('json', toStandardSchemaV1(WalletListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/transaction/execute',
    describeRoute({
      tags: ['plaid'],
      summary: 'Execute a transaction using an e-wallet',
      externalDocs: { url: '/api/products/virtual-accounts/#wallettransactionexecute' },
      operationId: 'walletTransactionExecute',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WalletTransactionExecuteResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    transaction_id:
                      'wallet-transaction-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                    status: 'EXECUTED',
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Execute a transaction using the specified e-wallet.\nSpecify the e-wallet to debit from, the counterparty to credit to, the idempotency key to prevent duplicate transactions, the amount and reference for the transaction.\nTransactions will settle in seconds to several days, depending on the underlying payment rail.',
    }),
    validator('json', toStandardSchemaV1(WalletTransactionExecuteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/transaction/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Fetch an e-wallet transaction',
      externalDocs: { url: '/api/products/virtual-accounts/#wallettransactionget' },
      operationId: 'walletTransactionGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WalletTransactionGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    transaction_id:
                      'wallet-transaction-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                    wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                    type: 'PAYOUT',
                    reference: 'Payout 99744',
                    amount: { iso_currency_code: 'GBP', value: 123.12 },
                    status: 'EXECUTED',
                    created_at: '2020-12-02T21:14:54Z',
                    last_status_update: '2020-12-02T21:15:01Z',
                    counterparty: {
                      numbers: { bacs: { account: '31926819', sort_code: '601613' } },
                      name: 'John Smith',
                    },
                    request_id: '4zlKapIkTm8p5KM',
                    related_transactions: [
                      {
                        id: 'wallet-transaction-id-sandbox-2ba30780-d549-4335-b1fe-c2a938aa39d2',
                        type: 'RETURN',
                      },
                    ],
                  },
                },
                'example-2': {
                  value: {
                    transaction_id:
                      'wallet-transaction-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                    wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                    type: 'PAYOUT',
                    reference: 'Payout 99744',
                    amount: { iso_currency_code: 'EUR', value: 456.78 },
                    status: 'EXECUTED',
                    created_at: '2020-12-02T21:14:54Z',
                    last_status_update: '2020-12-02T21:15:01Z',
                    counterparty: {
                      numbers: { international: { iban: 'GB33BUKB20201555555555' } },
                      name: 'John Smith',
                    },
                    request_id: '4zlKapIkTm8p5KM',
                    related_transactions: [],
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description: 'Fetch a specific e-wallet transaction',
    }),
    validator('json', toStandardSchemaV1(WalletTransactionGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/transaction/list',
    describeRoute({
      tags: ['plaid'],
      summary: 'List e-wallet transactions',
      externalDocs: { url: '/api/products/virtual-accounts/#wallettransactionlist' },
      operationId: 'walletTransactionList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WalletTransactionListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    next_cursor: 'YWJjMTIzIT8kKiYoKSctPUB',
                    transactions: [
                      {
                        transaction_id:
                          'wallet-transaction-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                        wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                        type: 'PAYOUT',
                        reference: 'Payout 99744',
                        amount: { iso_currency_code: 'GBP', value: 123.12 },
                        status: 'EXECUTED',
                        created_at: '2020-12-02T21:14:54Z',
                        last_status_update: '2020-12-02T21:15:01Z',
                        counterparty: {
                          numbers: { bacs: { account: '31926819', sort_code: '601613' } },
                          name: 'John Smith',
                        },
                        related_transactions: [
                          {
                            id: 'wallet-transaction-id-sandbox-2ba30780-d549-4335-b1fe-c2a938aa39d2',
                            type: 'RETURN',
                          },
                        ],
                      },
                      {
                        transaction_id:
                          'wallet-transaction-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                        wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                        type: 'PAYOUT',
                        reference: 'Payout 99744',
                        amount: { iso_currency_code: 'EUR', value: 456.78 },
                        status: 'EXECUTED',
                        created_at: '2020-12-02T21:14:54Z',
                        last_status_update: '2020-12-02T21:15:01Z',
                        counterparty: {
                          numbers: { international: { iban: 'GB33BUKB20201555555555' } },
                          name: 'John Smith',
                        },
                        related_transactions: [],
                      },
                    ],
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'This endpoint lists the latest transactions of the specified e-wallet. Transactions are returned in descending order by the `created_at` time.',
    }),
    validator('json', toStandardSchemaV1(WalletTransactionListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
