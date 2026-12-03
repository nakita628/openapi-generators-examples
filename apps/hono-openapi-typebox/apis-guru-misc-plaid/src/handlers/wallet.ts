import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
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
      description: 'Create an e-wallet. The response is the newly created e-wallet object.',
      externalDocs: { url: '/api/products/virtual-accounts/#walletcreate' },
      operationId: 'walletCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    balance: { current: 123.12, iso_currency_code: 'GBP' },
                    numbers: { bacs: { account: '12345678', sort_code: '123456' } },
                    recipient_id: 'recipient-id-production-9b6b4679-914b-445b-9450-efbdb80296f6',
                    request_id: '4zlKapIkTm8p5KM',
                    status: 'ACTIVE',
                    wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WalletCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create an e-wallet',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WalletCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/get',
    describeRoute({
      description: 'Fetch an e-wallet. The response includes the current balance.',
      externalDocs: { url: '/api/products/virtual-accounts/#walletget' },
      operationId: 'walletGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    balance: { current: 123.12, iso_currency_code: 'GBP' },
                    numbers: {
                      bacs: { account: '12345678', sort_code: '123456' },
                      international: { bic: 'BUKBGB22', iban: 'GB33BUKB20201555555555' },
                    },
                    recipient_id: 'recipient-id-production-9b6b4679-914b-445b-9450-efbdb80296f6',
                    request_id: '4zlKapIkTm8p5KM',
                    status: 'ACTIVE',
                    wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                  },
                },
                'example-2': {
                  value: {
                    balance: { current: 123.12, iso_currency_code: 'EUR' },
                    numbers: { international: { bic: 'ABNANL2A', iban: 'NL91ABNA0417164300' } },
                    recipient_id: 'recipient-id-production-9b6b4679-914b-445b-9450-efbdb80296f6',
                    request_id: '4zlKapIkTm8p5KM',
                    status: 'ACTIVE',
                    wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WalletGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Fetch an e-wallet',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WalletGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/list',
    describeRoute({
      description: 'This endpoint lists all e-wallets in descending order of creation.',
      externalDocs: { url: '/api/products/virtual-accounts/#walletlist' },
      operationId: 'walletList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: '4zlKapIkTm8p5KM',
                    wallets: [
                      {
                        balance: { current: 123.12, iso_currency_code: 'GBP' },
                        numbers: { bacs: { account: '12345678', sort_code: '123456' } },
                        recipient_id:
                          'recipient-id-production-9b6b4679-914b-445b-9450-efbdb80296f6',
                        status: 'ACTIVE',
                        wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                      },
                      {
                        balance: { current: 456.78, iso_currency_code: 'EUR' },
                        numbers: {
                          international: { bic: 'HBUKGB4B', iban: 'GB22HBUK40221241555626' },
                        },
                        recipient_id:
                          'recipient-id-production-9b6b4679-914b-445b-9450-efbdb80296f7',
                        status: 'ACTIVE',
                        wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a999',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WalletListResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of e-wallets',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WalletListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/transaction/execute',
    describeRoute({
      description:
        'Execute a transaction using the specified e-wallet.\nSpecify the e-wallet to debit from, the counterparty to credit to, the idempotency key to prevent duplicate transactions, the amount and reference for the transaction.\nTransactions will settle in seconds to several days, depending on the underlying payment rail.',
      externalDocs: { url: '/api/products/virtual-accounts/#wallettransactionexecute' },
      operationId: 'walletTransactionExecute',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: '4zlKapIkTm8p5KM',
                    status: 'EXECUTED',
                    transaction_id:
                      'wallet-transaction-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WalletTransactionExecuteResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Execute a transaction using an e-wallet',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WalletTransactionExecuteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/transaction/get',
    describeRoute({
      description: 'Fetch a specific e-wallet transaction',
      externalDocs: { url: '/api/products/virtual-accounts/#wallettransactionget' },
      operationId: 'walletTransactionGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    amount: { iso_currency_code: 'GBP', value: 123.12 },
                    counterparty: {
                      name: 'John Smith',
                      numbers: { bacs: { account: '31926819', sort_code: '601613' } },
                    },
                    created_at: '2020-12-02T21:14:54Z',
                    last_status_update: '2020-12-02T21:15:01Z',
                    reference: 'Payout 99744',
                    request_id: '4zlKapIkTm8p5KM',
                    status: 'EXECUTED',
                    transaction_id:
                      'wallet-transaction-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                    type: 'PAYOUT',
                    wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                  },
                },
                'example-2': {
                  value: {
                    amount: { iso_currency_code: 'EUR', value: 456.78 },
                    counterparty: {
                      name: 'John Smith',
                      numbers: { international: { iban: 'GB33BUKB20201555555555' } },
                    },
                    created_at: '2020-12-02T21:14:54Z',
                    last_status_update: '2020-12-02T21:15:01Z',
                    reference: 'Payout 99744',
                    request_id: '4zlKapIkTm8p5KM',
                    status: 'EXECUTED',
                    transaction_id:
                      'wallet-transaction-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                    type: 'PAYOUT',
                    wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WalletTransactionGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Fetch an e-wallet transaction',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WalletTransactionGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/transaction/list',
    describeRoute({
      description:
        'This endpoint lists the latest transactions of the specified e-wallet. Transactions are returned in descending order by the `created_at` time.',
      externalDocs: { url: '/api/products/virtual-accounts/#wallettransactionlist' },
      operationId: 'walletTransactionList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    next_cursor: 'YWJjMTIzIT8kKiYoKSctPUB',
                    request_id: '4zlKapIkTm8p5KM',
                    transactions: [
                      {
                        amount: { iso_currency_code: 'GBP', value: 123.12 },
                        counterparty: {
                          name: 'John Smith',
                          numbers: { bacs: { account: '31926819', sort_code: '601613' } },
                        },
                        created_at: '2020-12-02T21:14:54Z',
                        last_status_update: '2020-12-02T21:15:01Z',
                        reference: 'Payout 99744',
                        status: 'EXECUTED',
                        transaction_id:
                          'wallet-transaction-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                        type: 'PAYOUT',
                        wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                      },
                      {
                        amount: { iso_currency_code: 'EUR', value: 456.78 },
                        counterparty: {
                          name: 'John Smith',
                          numbers: { international: { iban: 'GB33BUKB20201555555555' } },
                        },
                        created_at: '2020-12-02T21:14:54Z',
                        last_status_update: '2020-12-02T21:15:01Z',
                        reference: 'Payout 99744',
                        status: 'EXECUTED',
                        transaction_id:
                          'wallet-transaction-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                        type: 'PAYOUT',
                        wallet_id: 'wallet-id-production-53e58b32-fc1c-46fe-bbd6-e584b27a88',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WalletTransactionListResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List e-wallet transactions',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WalletTransactionListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
