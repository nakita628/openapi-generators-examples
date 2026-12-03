import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  BankTransferGetRequestSchema,
  BankTransferGetResponseSchema,
  BankTransferCreateRequestSchema,
  BankTransferCreateResponseSchema,
  BankTransferListRequestSchema,
  BankTransferListResponseSchema,
  BankTransferCancelRequestSchema,
  BankTransferCancelResponseSchema,
  BankTransferEventListRequestSchema,
  BankTransferEventListResponseSchema,
  BankTransferEventSyncRequestSchema,
  BankTransferEventSyncResponseSchema,
  BankTransferSweepGetRequestSchema,
  BankTransferSweepGetResponseSchema,
  BankTransferSweepListRequestSchema,
  BankTransferSweepListResponseSchema,
  BankTransferBalanceGetRequestSchema,
  BankTransferBalanceGetResponseSchema,
  BankTransferMigrateAccountRequestSchema,
  BankTransferMigrateAccountResponseSchema,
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

export const bankTransferHandler = new Hono()
  .post(
    '/bank_transfer/get',
    describeRoute({
      summary: '(Deprecated) Retrieve a bank transfer',
      deprecated: true,
      tags: ['plaid'],
      externalDocs: { url: '/bank-transfers/reference#bank_transferget' },
      operationId: 'bankTransferGet',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BankTransferGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    bank_transfer: {
                      account_id: '6qL6lWoQkAfNE3mB8Kk5tAnvpX81qefrvvl7B',
                      ach_class: 'ppd',
                      amount: '12.34',
                      cancellable: true,
                      created: '2020-08-06T17:27:15Z',
                      custom_tag: 'my tag',
                      description: 'Testing2',
                      direction: 'outbound',
                      failure_reason: null,
                      id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      iso_currency_code: 'USD',
                      metadata: { key1: 'value1', key2: 'value2' },
                      network: 'ach',
                      origination_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      status: 'pending',
                      type: 'credit',
                      user: {
                        email_address: 'plaid@plaid.com',
                        legal_name: 'John Smith',
                        routing_number: '111111111',
                      },
                    },
                    request_id: 'saKrIBuEB9qJZno',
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
        'The `/bank_transfer/get` fetches information about the bank transfer corresponding to the given `bank_transfer_id`.',
    }),
    validator('json', toStandardSchemaV1(BankTransferGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/create',
    describeRoute({
      summary: '(Deprecated) Create a bank transfer',
      deprecated: true,
      tags: ['plaid'],
      externalDocs: { url: '/bank-transfers/reference#bank_transfercreate' },
      operationId: 'bankTransferCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BankTransferCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    bank_transfer: {
                      account_id: '6qL6lWoQkAfNE3mB8Kk5tAnvpX81qefrvvl7B',
                      ach_class: 'ppd',
                      amount: '12.34',
                      cancellable: true,
                      created: '2020-08-06T17:27:15Z',
                      custom_tag: 'my tag',
                      description: 'Testing2',
                      direction: 'outbound',
                      failure_reason: null,
                      id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      iso_currency_code: 'USD',
                      metadata: { key1: 'value1', key2: 'value2' },
                      network: 'ach',
                      origination_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      status: 'pending',
                      type: 'credit',
                      user: {
                        email_address: 'plaid@plaid.com',
                        legal_name: 'John Smith',
                        routing_number: '111111111',
                      },
                    },
                    request_id: 'saKrIBuEB9qJZno',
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
      description: 'Use the `/bank_transfer/create` endpoint to initiate a new bank transfer.',
    }),
    validator('json', toStandardSchemaV1(BankTransferCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/list',
    describeRoute({
      summary: '(Deprecated) List bank transfers',
      deprecated: true,
      tags: ['plaid'],
      externalDocs: { url: '/bank-transfers/reference#bank_transferlist' },
      operationId: 'bankTransferList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BankTransferListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    bank_transfers: [
                      {
                        account_id: '6qL6lWoQkAfNE3mB8Kk5tAnvpX81qefrvvl7B',
                        ach_class: 'ppd',
                        amount: '12.34',
                        cancellable: true,
                        created: '2020-08-06T17:27:15Z',
                        custom_tag: 'my tag',
                        description: 'Testing2',
                        direction: 'outbound',
                        failure_reason: null,
                        id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                        iso_currency_code: 'USD',
                        metadata: { key1: 'value1', key2: 'value2' },
                        network: 'ach',
                        origination_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                        status: 'pending',
                        type: 'credit',
                        user: {
                          email_address: 'plaid@plaid.com',
                          legal_name: 'John Smith',
                          routing_number: '111111111',
                        },
                      },
                    ],
                    request_id: 'saKrIBuEB9qJZno',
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
        'Use the `/bank_transfer/list` endpoint to see a list of all your bank transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired bank transfers.\n',
    }),
    validator('json', toStandardSchemaV1(BankTransferListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/cancel',
    describeRoute({
      summary: '(Deprecated) Cancel a bank transfer',
      deprecated: true,
      tags: ['plaid'],
      externalDocs: { url: '/bank-transfers/reference#bank_transfercancel' },
      operationId: 'bankTransferCancel',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BankTransferCancelResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZno' } } },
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
        'Use the `/bank_transfer/cancel` endpoint to cancel a bank transfer.  A transfer is eligible for cancelation if the `cancellable` property returned by `/bank_transfer/get` is `true`.',
    }),
    validator('json', toStandardSchemaV1(BankTransferCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/event/list',
    describeRoute({
      summary: 'List bank transfer events',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/auth#bank_transfereventlist' },
      operationId: 'bankTransferEventList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BankTransferEventListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    bank_transfer_events: [
                      {
                        account_id: '6qL6lWoQkAfNE3mB8Kk5tAnvpX81qefrvvl7B',
                        bank_transfer_amount: '12.34',
                        bank_transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                        bank_transfer_iso_currency_code: 'USD',
                        bank_transfer_type: 'credit',
                        direction: 'outbound',
                        event_id: 1,
                        event_type: 'pending',
                        failure_reason: null,
                        origination_account_id: null,
                        receiver_details: null,
                        timestamp: '2020-08-06T17:27:15Z',
                      },
                    ],
                    request_id: 'mdqfuVxeoza6mhu',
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
        'Use the `/bank_transfer/event/list` endpoint to get a list of Plaid-initiated ACH or bank transfer events based on specified filter criteria. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://plaid.com/docs/auth/coverage/microdeposit-events/).',
    }),
    validator('json', toStandardSchemaV1(BankTransferEventListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/event/sync',
    describeRoute({
      summary: 'Sync bank transfer events',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/auth/#bank_transfereventsync' },
      operationId: 'bankTransferEventSync',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BankTransferEventSyncResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    bank_transfer_events: [
                      {
                        account_id: '6qL6lWoQkAfNE3mB8Kk5tAnvpX81qefrvvl7B',
                        bank_transfer_amount: '12.34',
                        bank_transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                        bank_transfer_iso_currency_code: 'USD',
                        bank_transfer_type: 'credit',
                        direction: 'outbound',
                        event_id: 1,
                        event_type: 'pending',
                        failure_reason: null,
                        origination_account_id: null,
                        receiver_details: null,
                        timestamp: '2020-08-06T17:27:15Z',
                      },
                    ],
                    request_id: 'mdqfuVxeoza6mhu',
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
        '`/bank_transfer/event/sync` allows you to request up to the next 25 Plaid-initiated bank transfer events that happened after a specific `event_id`. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://plaid.com/docs/auth/coverage/microdeposit-events/).',
    }),
    validator('json', toStandardSchemaV1(BankTransferEventSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/sweep/get',
    describeRoute({
      summary: '(Deprecated) Retrieve a sweep',
      deprecated: true,
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/#bank_transfersweepget' },
      operationId: 'bankTransferSweepGet',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BankTransferSweepGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    sweep: {
                      id: 'd5394a4d-0b04-4a02-9f4a-7ca5c0f52f9d',
                      created_at: '2020-08-06T17:27:15Z',
                      amount: '12.34',
                      iso_currency_code: 'USD',
                    },
                    request_id: 'saKrIBuEB9qJZno',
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
        'The `/bank_transfer/sweep/get` endpoint fetches information about the sweep corresponding to the given `sweep_id`.',
    }),
    validator('json', toStandardSchemaV1(BankTransferSweepGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/sweep/list',
    describeRoute({
      summary: '(Deprecated) List sweeps',
      deprecated: true,
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/#bank_transfersweeplist' },
      operationId: 'bankTransferSweepList',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BankTransferSweepListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    sweeps: [
                      {
                        id: 'd5394a4d-0b04-4a02-9f4a-7ca5c0f52f9d',
                        created_at: '2020-08-06T17:27:15Z',
                        amount: '12.34',
                        iso_currency_code: 'USD',
                      },
                    ],
                    request_id: 'saKrIBuEB9qJZno',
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
        'The `/bank_transfer/sweep/list` endpoint fetches information about the sweeps matching the given filters.',
    }),
    validator('json', toStandardSchemaV1(BankTransferSweepListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/balance/get',
    describeRoute({
      summary: '(Deprecated) Get balance of your Bank Transfer account',
      deprecated: true,
      tags: ['plaid'],
      externalDocs: { url: '/bank-transfers/reference#bank_transferbalanceget' },
      operationId: 'bankTransferBalanceGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BankTransferBalanceGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    balance: { available: '1721.70', transactable: '721.70' },
                    origination_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                    request_id: 'mdqfuVxeoza6mhu',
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
        'Use the `/bank_transfer/balance/get` endpoint to see the available balance in your bank transfer account. Debit transfers increase this balance once their status is posted. Credit transfers decrease this balance when they are created.\n\nThe transactable balance shows the amount in your account that you are able to use for transfers, and is essentially your available balance minus your minimum balance.\n\nNote that this endpoint can only be used with FBO accounts, when using Bank Transfers in the Full Service configuration. It cannot be used on your own account when using Bank Transfers in the BTS Platform configuration.',
    }),
    validator('json', toStandardSchemaV1(BankTransferBalanceGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/migrate_account',
    describeRoute({
      summary: '(Deprecated) Migrate account into Bank Transfers',
      deprecated: true,
      tags: ['plaid'],
      externalDocs: { url: '/bank-transfers/reference#bank_transfermigrate_account' },
      operationId: 'bankTransferMigrateAccount',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BankTransferMigrateAccountResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    access_token: 'access-sandbox-435beced-94e8-4df3-a181-1dde1cfa19f0',
                    account_id: 'zvyDgbeeDluZ43AJP6m5fAxDlgoZXDuoy5gjN',
                    request_id: 'mdqfuVxeoza6mhu',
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
        'As an alternative to adding Items via Link, you can also use the `/bank_transfer/migrate_account` endpoint to migrate known account and routing numbers to Plaid Items.  Note that Items created in this way are not compatible with endpoints for other products, such as `/accounts/balance/get`, and can only be used with Bank Transfer endpoints.  If you require access to other endpoints, create the Item through Link instead.  Access to `/bank_transfer/migrate_account` is not enabled by default; to obtain access, contact your Plaid account manager.',
    }),
    validator('json', toStandardSchemaV1(BankTransferMigrateAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
