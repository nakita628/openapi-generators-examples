import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  TransferAuthorizationCreateRequestSchema,
  TransferAuthorizationCreateResponseSchema,
  TransferCancelRequestSchema,
  TransferCancelResponseSchema,
  TransferCapabilitiesGetRequestSchema,
  TransferCapabilitiesGetResponseSchema,
  TransferCreateRequestSchema,
  TransferCreateResponseSchema,
  TransferEventListRequestSchema,
  TransferEventListResponseSchema,
  TransferEventSyncRequestSchema,
  TransferEventSyncResponseSchema,
  TransferGetRequestSchema,
  TransferGetResponseSchema,
  TransferIntentCreateRequestSchema,
  TransferIntentCreateResponseSchema,
  TransferIntentGetRequestSchema,
  TransferIntentGetResponseSchema,
  TransferListRequestSchema,
  TransferListResponseSchema,
  TransferMigrateAccountRequestSchema,
  TransferMigrateAccountResponseSchema,
  TransferOriginatorCreateRequestSchema,
  TransferOriginatorCreateResponseSchema,
  TransferOriginatorGetRequestSchema,
  TransferOriginatorGetResponseSchema,
  TransferOriginatorListRequestSchema,
  TransferOriginatorListResponseSchema,
  TransferQuestionnaireCreateRequestSchema,
  TransferQuestionnaireCreateResponseSchema,
  TransferRecurringCancelRequestSchema,
  TransferRecurringCancelResponseSchema,
  TransferRecurringCreateRequestSchema,
  TransferRecurringCreateResponseSchema,
  TransferRecurringGetRequestSchema,
  TransferRecurringGetResponseSchema,
  TransferRecurringListRequestSchema,
  TransferRecurringListResponseSchema,
  TransferRefundCancelRequestSchema,
  TransferRefundCancelResponseSchema,
  TransferRefundCreateRequestSchema,
  TransferRefundCreateResponseSchema,
  TransferRefundGetRequestSchema,
  TransferRefundGetResponseSchema,
  TransferRepaymentListRequestSchema,
  TransferRepaymentListResponseSchema,
  TransferRepaymentReturnListRequestSchema,
  TransferRepaymentReturnListResponseSchema,
  TransferSweepGetRequestSchema,
  TransferSweepGetResponseSchema,
  TransferSweepListRequestSchema,
  TransferSweepListResponseSchema,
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

export const transferHandler = new Hono()
  .post(
    '/transfer/authorization/create',
    describeRoute({
      description:
        "Use the `/transfer/authorization/create` endpoint to determine transfer failure risk.\n\nIn Plaid's Sandbox environment the decisions will be returned as follows:\n\n  - To approve a transfer with null rationale code, make an authorization request with an `amount` less than the available balance in the account.\n\n  - To approve a transfer with the rationale code `MANUALLY_VERIFIED_ITEM`, create an Item in Link through the [Same Day Micro-deposits flow](https://plaid.com/docs/auth/coverage/testing/#testing-same-day-micro-deposits).\n\n  - To approve a transfer with the rationale code `ITEM_LOGIN_REQUIRED`, [reset the login for an Item](https://plaid.com/docs/sandbox/#item_login_required).\n\n  - To decline a transfer with the rationale code `NSF`, the available balance on the account must be less than the authorization `amount`. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.\n\n  - To decline a transfer with the rationale code `RISK`, the available balance on the account must be exactly $0. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.\n\n`device.ip_address`, `device.user_agent` are required fields.\n\nFor [Guarantee](https://www.plaid.com/docs//transfer/guarantee/), the following fields are required : `idempotency_key`, `user.phone_number` (optional if `email_address` provided), `user.email_address` (optional if `phone_number` provided), `device.ip_address`, `device.user_agent`, and `user_present`.",
      externalDocs: { url: '/api/products/transfer/#transferauthorizationcreate' },
      operationId: 'transferAuthorizationCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    authorization: {
                      created: '2020-08-06T17:27:15Z',
                      decision: 'approved',
                      decision_rationale: null,
                      guarantee_decision: 'GUARANTEED',
                      guarantee_decision_rationale: null,
                      id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      proposed_transfer: {
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        ach_class: 'ppd',
                        amount: '12.34',
                        funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                        iso_currency_code: 'USD',
                        network: 'ach',
                        origination_account_id: '',
                        originator_client_id: null,
                        type: 'credit',
                        user: {
                          address: {
                            city: 'San Francisco',
                            country: 'US',
                            postal_code: '94053',
                            region: 'CA',
                            street: '123 Main St.',
                          },
                          email_address: 'acharleston@email.com',
                          legal_name: 'Anne Charleston',
                          phone_number: '510-555-0128',
                        },
                      },
                    },
                    request_id: 'saKrIBuEB9qJZno',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferAuthorizationCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Create a transfer authorization',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferAuthorizationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/cancel',
    describeRoute({
      description:
        'Use the `/transfer/cancel` endpoint to cancel a transfer.  A transfer is eligible for cancellation if the `cancellable` property returned by `/transfer/get` is `true`.',
      externalDocs: { url: '/api/products/transfer/#transfercancel' },
      operationId: 'transferCancel',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZno' } } },
              schema: resolver(toStandardSchemaV1(TransferCancelResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Cancel a transfer',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/capabilities/get',
    describeRoute({
      description:
        'Use the `/transfer/capabilities/get` endpoint to determine the RTP eligibility information of a transfer.',
      externalDocs: { url: '/api/products/transfer/#transfercapabilitiesget' },
      operationId: 'transferCapabilitiesGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    institution_supported_networks: { rtp: { credit: true } },
                    request_id: 'saKrIBuEB9qJZno',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferCapabilitiesGetResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get RTP eligibility information of a transfer',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferCapabilitiesGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/create',
    describeRoute({
      description: 'Use the `/transfer/create` endpoint to initiate a new transfer.',
      externalDocs: { url: '/api/products/transfer/#transfercreate' },
      operationId: 'transferCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'saKrIBuEB9qJZno',
                    transfer: {
                      account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                      ach_class: 'ppd',
                      amount: '12.34',
                      cancellable: true,
                      created: '2020-08-06T17:27:15Z',
                      description: 'payment',
                      expected_settlement_date: '2020-08-04',
                      failure_reason: null,
                      funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      guarantee_decision: 'GUARANTEED',
                      guarantee_decision_rationale: null,
                      id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      iso_currency_code: 'USD',
                      metadata: { key1: 'value1', key2: 'value2' },
                      network: 'ach',
                      origination_account_id: '',
                      originator_client_id: '569ed2f36b3a3a021713abc1',
                      recurring_transfer_id: null,
                      refunds: [],
                      standard_return_window: '2020-08-07',
                      status: 'pending',
                      type: 'credit',
                      unauthorized_return_window: '2020-10-07',
                      user: {
                        address: {
                          city: 'San Francisco',
                          country: 'US',
                          postal_code: '94053',
                          region: 'CA',
                          street: '123 Main St.',
                        },
                        email_address: 'acharleston@email.com',
                        legal_name: 'Anne Charleston',
                        phone_number: '510-555-0128',
                      },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Create a transfer',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/event/list',
    describeRoute({
      description:
        'Use the `/transfer/event/list` endpoint to get a list of transfer events based on specified filter criteria.',
      externalDocs: { url: '/api/products/transfer/#transfereventlist' },
      operationId: 'transferEventList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'mdqfuVxeoza6mhu',
                    transfer_events: [
                      {
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        event_id: 1,
                        event_type: 'posted',
                        failure_reason: null,
                        funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                        origination_account_id: '',
                        originator_client_id: '569ed2f36b3a3a021713abc1',
                        refund_id: null,
                        sweep_amount: null,
                        sweep_id: null,
                        timestamp: '2019-12-09T17:27:15Z',
                        transfer_amount: '12.34',
                        transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                        transfer_type: 'credit',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferEventListResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'List transfer events',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferEventListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/event/sync',
    describeRoute({
      description:
        '`/transfer/event/sync` allows you to request up to the next 25 transfer events that happened after a specific `event_id`. Use the `/transfer/event/sync` endpoint to guarantee you have seen all transfer events. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://www.plaid.com/docs/auth/coverage/microdeposit-events/).',
      externalDocs: { url: '/api/products/transfer/#transfereventsync' },
      operationId: 'transferEventSync',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'mdqfuVxeoza6mhu',
                    transfer_events: [
                      {
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        event_id: 1,
                        event_type: 'pending',
                        failure_reason: null,
                        funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                        origination_account_id: '',
                        originator_client_id: null,
                        refund_id: null,
                        sweep_amount: null,
                        sweep_id: null,
                        timestamp: '2019-12-09T17:27:15Z',
                        transfer_amount: '12.34',
                        transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                        transfer_type: 'credit',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferEventSyncResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Sync transfer events',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferEventSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/get',
    describeRoute({
      description:
        'The `/transfer/get` endpoint fetches information about the transfer corresponding to the given `transfer_id`.',
      externalDocs: { url: '/api/products/transfer/#transferget' },
      operationId: 'transferGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'saKrIBuEB9qJZno',
                    transfer: {
                      account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                      ach_class: 'ppd',
                      amount: '12.34',
                      cancellable: true,
                      created: '2020-08-06T17:27:15Z',
                      description: 'Desc',
                      expected_settlement_date: '2020-08-04',
                      failure_reason: {
                        ach_return_code: 'R13',
                        description: 'Invalid ACH routing number',
                      },
                      funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      guarantee_decision: null,
                      guarantee_decision_rationale: null,
                      id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      iso_currency_code: 'USD',
                      metadata: { key1: 'value1', key2: 'value2' },
                      network: 'ach',
                      origination_account_id: '',
                      originator_client_id: null,
                      recurring_transfer_id: null,
                      refunds: [],
                      standard_return_window: '2020-08-07',
                      status: 'pending',
                      type: 'credit',
                      unauthorized_return_window: '2020-10-07',
                      user: {
                        address: {
                          city: 'San Francisco',
                          country: 'US',
                          postal_code: '94053',
                          region: 'CA',
                          street: '123 Main St.',
                        },
                        email_address: 'acharleston@email.com',
                        legal_name: 'Anne Charleston',
                        phone_number: '510-555-0128',
                      },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferGetResponseSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Retrieve a transfer',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/intent/create',
    describeRoute({
      description:
        'Use the `/transfer/intent/create` endpoint to generate a transfer intent object and invoke the Transfer UI.',
      externalDocs: { url: '/api/products/transfer/#transferintentcreate' },
      operationId: 'transferIntentCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'saKrIBuEB9qJZno',
                    transfer_intent: {
                      account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                      ach_class: 'ppd',
                      amount: '12.34',
                      created: '2020-08-06T17:27:15Z',
                      description: 'Desc',
                      funding_account_id: '9853defc-e703-463d-86b1-dc0607a45359',
                      id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      iso_currency_code: 'USD',
                      metadata: { key1: 'value1', key2: 'value2' },
                      mode: 'PAYMENT',
                      origination_account_id: '9853defc-e703-463d-86b1-dc0607a45359',
                      status: 'PENDING',
                      user: {
                        address: {
                          city: 'San Francisco',
                          country: 'US',
                          postal_code: '94103',
                          region: 'CA',
                          street: '100 Market Street',
                        },
                        email_address: 'acharleston@email.com',
                        legal_name: 'Anne Charleston',
                        phone_number: '123-456-7890',
                      },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferIntentCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Create a transfer intent object to invoke the Transfer UI',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferIntentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/intent/get',
    describeRoute({
      description:
        'Use the `/transfer/intent/get` endpoint to retrieve more information about a transfer intent.',
      externalDocs: { url: '/api/products/transfer/#transferintentget' },
      operationId: 'transferIntentGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'saKrIBuEB9qJZno',
                    transfer_intent: {
                      account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                      ach_class: 'ppd',
                      amount: '12.34',
                      authorization_decision: 'APPROVED',
                      authorization_decision_rationale: null,
                      created: '2019-12-09T17:27:15Z',
                      description: 'Desc',
                      failure_reason: null,
                      funding_account_id: '9853defc-e703-463d-86b1-dc0607a45359',
                      guarantee_decision: null,
                      guarantee_decision_rationale: null,
                      id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      iso_currency_code: 'USD',
                      metadata: { key1: 'value1', key2: 'value2' },
                      mode: 'DISBURSEMENT',
                      origination_account_id: '9853defc-e703-463d-86b1-dc0607a45359',
                      status: 'SUCCEEDED',
                      transfer_id: '590ecd12-1dcc-7eae-4ad6-c28d1ec90df2',
                      user: {
                        address: {
                          city: 'San Francisco',
                          country: 'US',
                          postal_code: '94053',
                          region: 'California',
                          street: '123 Main St.',
                        },
                        email_address: 'acharleston@email.com',
                        legal_name: 'Anne Charleston',
                        phone_number: '510-555-0128',
                      },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferIntentGetResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Retrieve more information about a transfer intent',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferIntentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/list',
    describeRoute({
      description:
        'Use the `/transfer/list` endpoint to see a list of all your transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired transfers.\n',
      externalDocs: { url: '/api/products/transfer/#transferlist' },
      operationId: 'transferList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'saKrIBuEB9qJZno',
                    transfers: [
                      {
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        ach_class: 'ppd',
                        amount: '12.34',
                        cancellable: true,
                        created: '2019-12-09T17:27:15Z',
                        description: 'Desc',
                        expected_settlement_date: '2020-08-04',
                        failure_reason: {
                          ach_return_code: 'R13',
                          description: 'Invalid ACH routing number',
                        },
                        funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                        guarantee_decision: null,
                        guarantee_decision_rationale: null,
                        id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                        iso_currency_code: 'USD',
                        metadata: { key1: 'value1', key2: 'value2' },
                        network: 'ach',
                        origination_account_id: '',
                        originator_client_id: null,
                        recurring_transfer_id: null,
                        refunds: [],
                        standard_return_window: '2020-08-07',
                        status: 'pending',
                        type: 'credit',
                        unauthorized_return_window: '2020-10-07',
                        user: {
                          address: {
                            city: 'San Francisco',
                            country: 'US',
                            postal_code: '94053',
                            region: 'CA',
                            street: '123 Main St.',
                          },
                          email_address: 'acharleston@email.com',
                          legal_name: 'Anne Charleston',
                          phone_number: '510-555-0128',
                        },
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferListResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'List transfers',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/migrate_account',
    describeRoute({
      description:
        'As an alternative to adding Items via Link, you can also use the `/transfer/migrate_account` endpoint to migrate known account and routing numbers to Plaid Items.  Note that Items created in this way are not compatible with endpoints for other products, such as `/accounts/balance/get`, and can only be used with Transfer endpoints.  If you require access to other endpoints, create the Item through Link instead.  Access to `/transfer/migrate_account` is not enabled by default; to obtain access, contact your Plaid Account Manager.',
      externalDocs: { url: '/api/products/transfer/#transfermigrate_account' },
      operationId: 'transferMigrateAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    access_token: 'access-sandbox-435beced-94e8-4df3-a181-1dde1cfa19f0',
                    account_id: 'zvyDgbeeDluZ43AJP6m5fAxDlgoZXDuoy5gjN',
                    request_id: 'mdqfuVxeoza6mhu',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferMigrateAccountResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Migrate account into Transfers',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferMigrateAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/create',
    describeRoute({
      description:
        'Use the `/transfer/originator/create` endpoint to create a new originator and return an `originator_client_id`.',
      externalDocs: { url: '/api/products/transfer/#transferoriginatorcreate' },
      operationId: 'transferOriginatorCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    company_name: 'Marketplace of Shannon',
                    originator_client_id: '6a65dh3d1h0d1027121ak184',
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferOriginatorCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Create a new originator',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferOriginatorCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/get',
    describeRoute({
      description:
        "The `/transfer/originator/get` endpoint gets status updates for an originator's onboarding process. This information is also available via the Transfer page on the Plaid dashboard.",
      externalDocs: { url: '/api/products/transfer/#transferoriginatorget' },
      operationId: 'transferOriginatorGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    originator: {
                      client_id: '6a65dh3d1h0d1027121ak184',
                      company_name: 'Plaid',
                      transfer_diligence_status: 'approved',
                    },
                    request_id: 'saKrIBuEB9qJZno',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferOriginatorGetResponseSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: "Get status of an originator's onboarding",
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferOriginatorGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/list',
    describeRoute({
      description:
        "The `/transfer/originator/list` endpoint gets status updates for all of your originators' onboarding. This information is also available via the Plaid dashboard.",
      externalDocs: { url: '/api/products/transfer/#transferoriginatorlist' },
      operationId: 'transferOriginatorList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    originators: [
                      {
                        client_id: '6a65dh3d1h0d1027121ak184',
                        transfer_diligence_status: 'approved',
                      },
                      {
                        client_id: '8g89as4d2k1d9852938ba019',
                        transfer_diligence_status: 'denied',
                      },
                    ],
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferOriginatorListResponseSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: "Get status of all originators' onboarding",
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferOriginatorListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/questionnaire/create',
    describeRoute({
      description:
        'The `/transfer/questionnaire/create` endpoint generates a Plaid-hosted onboarding UI URL. Redirect the originator to this URL to provide their due diligence information and agree to Plaid’s terms for ACH money movement.',
      externalDocs: { url: '/api/products/transfer/#transferquestionnairecreate' },
      operationId: 'transferQuestionnaireCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    onboarding_url: 'https://plaid.com/originator/hIFGXx1zM5pFerygu7lw',
                    request_id: 'saKrIBuEB9qJZno',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferQuestionnaireCreateResponseSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Generate a Plaid-hosted onboarding UI URL.',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferQuestionnaireCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/cancel',
    describeRoute({
      description:
        "Use the `/transfer/recurring/cancel` endpoint to cancel a recurring transfer.  Scheduled transfer that hasn't been submitted to bank will be cancelled.",
      externalDocs: { url: '/api/products/transfer/#transferrecurringcancel' },
      operationId: 'transferRecurringCancel',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZno' } } },
              schema: resolver(toStandardSchemaV1(TransferRecurringCancelResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Cancel a recurring transfer.',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferRecurringCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/create',
    describeRoute({
      description:
        'Use the `/transfer/recurring/create` endpoint to initiate a new recurring transfer.',
      externalDocs: { url: '/api/products/transfer/#transferrecurringcreate' },
      operationId: 'transferRecurringCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    decision: 'approved',
                    decision_rationale: null,
                    recurring_transfer: {
                      account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                      ach_class: 'ppd',
                      amount: '12.34',
                      created: '2022-07-05T12:48:37Z',
                      description: 'payment',
                      funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      iso_currency_code: 'USD',
                      network: 'ach',
                      next_origination_date: '2022-10-28',
                      origination_account_id: '',
                      recurring_transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      schedule: {
                        end_date: '2023-10-01',
                        interval_count: 1,
                        interval_execution_day: 5,
                        interval_unit: 'week',
                        start_date: '2022-10-01',
                      },
                      status: 'active',
                      test_clock_id: 'b33a6eda-5e97-5d64-244a-a9274110151c',
                      transfer_ids: [],
                      type: 'debit',
                      user: {
                        address: {
                          city: 'San Francisco',
                          country: 'US',
                          postal_code: '94053',
                          region: 'CA',
                          street: '123 Main St.',
                        },
                        email_address: 'acharleston@email.com',
                        legal_name: 'Anne Charleston',
                        phone_number: '510-555-0128',
                      },
                    },
                    request_id: 'saKrIBuEB9qJZno',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferRecurringCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Create a recurring transfer',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferRecurringCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/get',
    describeRoute({
      description:
        'The `/transfer/recurring/get` fetches information about the recurring transfer corresponding to the given `recurring_transfer_id`.',
      externalDocs: { url: '/api/products/transfer/#transferrecurringget' },
      operationId: 'transferRecurringGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    recurring_transfer: {
                      account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                      ach_class: 'ppd',
                      amount: '12.34',
                      created: '2022-07-05T12:48:37Z',
                      description: 'payment',
                      funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      iso_currency_code: 'USD',
                      network: 'ach',
                      next_origination_date: '2022-10-28',
                      origination_account_id: '',
                      recurring_transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      schedule: {
                        end_date: '2023-10-01',
                        interval_count: 1,
                        interval_execution_day: 5,
                        interval_unit: 'week',
                        start_date: '2022-10-01',
                      },
                      status: 'active',
                      test_clock_id: null,
                      transfer_ids: [
                        '271ef220-dbf8-caeb-a7dc-a2b3e8a80963',
                        'c8dbaf75-2abb-e2dc-4171-12448e13b848',
                      ],
                      type: 'debit',
                      user: {
                        address: {
                          city: 'San Francisco',
                          country: 'US',
                          postal_code: '94053',
                          region: 'CA',
                          street: '123 Main St.',
                        },
                        email_address: 'acharleston@email.com',
                        legal_name: 'Anne Charleston',
                        phone_number: '510-555-0128',
                      },
                    },
                    request_id: 'saKrIBuEB9qJZno',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferRecurringGetResponseSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Retrieve a recurring transfer',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferRecurringGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/list',
    describeRoute({
      description:
        'Use the `/transfer/recurring/list` endpoint to see a list of all your recurring transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired recurring transfers.\n',
      externalDocs: { url: '/api/products/transfer/#transferrecurringlist' },
      operationId: 'transferRecurringList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    recurring_transfers: [
                      {
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        ach_class: 'ppd',
                        amount: '12.34',
                        created: '2022-07-05T12:48:37Z',
                        description: 'payment',
                        funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                        iso_currency_code: 'USD',
                        network: 'ach',
                        next_origination_date: '2022-10-28',
                        origination_account_id: '',
                        recurring_transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                        schedule: {
                          end_date: '2023-10-01',
                          interval_count: 1,
                          interval_execution_day: 5,
                          interval_unit: 'week',
                          start_date: '2022-10-01',
                        },
                        status: 'active',
                        test_clock_id: null,
                        transfer_ids: ['4242fc8d-3ec6-fb38-fa0c-a8e37d03cd57'],
                        type: 'debit',
                        user: {
                          address: {
                            city: 'San Francisco',
                            country: 'US',
                            postal_code: '94053',
                            region: 'CA',
                            street: '123 Main St.',
                          },
                          email_address: 'acharleston@email.com',
                          legal_name: 'Anne Charleston',
                          phone_number: '510-555-0128',
                        },
                      },
                    ],
                    request_id: 'saKrIBuEB9qJZno',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferRecurringListResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'List recurring transfers',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferRecurringListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/cancel',
    describeRoute({
      description:
        'Use the `/transfer/refund/cancel` endpoint to cancel a refund.  A refund is eligible for cancellation if it has not yet been submitted to the payment network.',
      externalDocs: { url: '/api/products/transfer/#transferrefundcancel' },
      operationId: 'transferRefundCancel',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZno' } } },
              schema: resolver(toStandardSchemaV1(TransferRefundCancelResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Cancel a refund',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferRefundCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/create',
    describeRoute({
      description:
        "Use the `/transfer/refund/create` endpoint to create a refund for a transfer. A transfer can be refunded if the transfer was initiated in the past 180 days.\n\nProcessing of the refund will not occur until at least 3 business days following the transfer's settlement date, plus any hold/settlement delays. This 3-day window helps better protect your business from regular ACH returns. Consumer initiated returns (unauthorized returns) could still happen for about 60 days from the settlement date. If the original transfer is canceled, returned or failed, all pending refunds will automatically be canceled. Processed refunds cannot be revoked.",
      externalDocs: { url: '/api/products/transfer/#transferrefundcreate' },
      operationId: 'transferRefundCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    refund: {
                      amount: '12.34',
                      created: '2020-08-06T17:27:15Z',
                      id: '667af684-9ee1-4f5f-862a-633ec4c545cc',
                      status: 'pending',
                      transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                    },
                    request_id: 'saKrIBuEB9qJZno',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferRefundCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Create a refund',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferRefundCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/get',
    describeRoute({
      description:
        'The `/transfer/refund/get` endpoint fetches information about the refund corresponding to the given `refund_id`.',
      externalDocs: { url: '/api/products/transfer/#transferrefundget' },
      operationId: 'transferRefundGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    refund: {
                      amount: '12.34',
                      created: '2020-08-06T17:27:15Z',
                      id: '667af684-9ee1-4f5f-862a-633ec4c545cc',
                      status: 'pending',
                      transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                    },
                    request_id: 'saKrIBuEB9qJZno',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferRefundGetResponseSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Retrieve a refund',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferRefundGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/repayment/list',
    describeRoute({
      description:
        'The `/transfer/repayment/list` endpoint fetches repayments matching the given filters. Repayments are returned in reverse-chronological order (most recent first) starting at the given `start_time`.',
      externalDocs: { url: '/api/products/transfer/#transferrepaymentlist' },
      operationId: 'transferRepaymentList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    repayments: [
                      {
                        amount: '12.34',
                        created: '2019-12-09T12:34:56Z',
                        iso_currency_code: 'USD',
                        repayment_id: 'd4bfce70-2470-4298-ae87-5e9b3e18bfaf',
                      },
                    ],
                    request_id: 'h0dvmW8g4r2Z0KX',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferRepaymentListResponseSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Lists historical repayments',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferRepaymentListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/repayment/return/list',
    describeRoute({
      description:
        'The `/transfer/repayment/return/list` endpoint retrieves the set of returns that were batched together into the specified repayment. The sum of amounts of returns retrieved by this request equals the amount of the repayment.',
      externalDocs: { url: '/api/products/transfer/#transferrepaymentreturnlist' },
      operationId: 'transferRepaymentReturnList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    repayment_returns: [
                      {
                        amount: '12.34',
                        event_id: 5,
                        iso_currency_code: 'USD',
                        transfer_id: 'd4bfce70-2470-4298-ae87-5e9b3e18bfaf',
                      },
                    ],
                    request_id: 'Ay70UHyBmbY0wUf',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferRepaymentReturnListResponseSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'List the returns included in a repayment',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferRepaymentReturnListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/sweep/get',
    describeRoute({
      description:
        'The `/transfer/sweep/get` endpoint fetches a sweep corresponding to the given `sweep_id`.',
      externalDocs: { url: '/api/products/transfer/#transfersweepget' },
      operationId: 'transferSweepGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'saKrIBuEB9qJZno',
                    sweep: {
                      amount: '12.34',
                      created: '2020-08-06T17:27:15Z',
                      funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      id: '8c2fda9a-aa2f-4735-a00f-f4e0d2d2faee',
                      iso_currency_code: 'USD',
                      settled: '2020-08-07',
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferSweepGetResponseSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Retrieve a sweep',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferSweepGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/sweep/list',
    describeRoute({
      description: 'The `/transfer/sweep/list` endpoint fetches sweeps matching the given filters.',
      externalDocs: { url: '/api/products/transfer/#transfersweeplist' },
      operationId: 'transferSweepList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'saKrIBuEB9qJZno',
                    sweeps: [
                      {
                        amount: '-12.34',
                        created: '2019-12-09T17:27:15Z',
                        funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                        id: 'd5394a4d-0b04-4a02-9f4a-7ca5c0f52f9d',
                        iso_currency_code: 'USD',
                        originator_client_id: null,
                        settled: '2019-12-10',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransferSweepListResponseSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'List sweeps',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransferSweepListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
