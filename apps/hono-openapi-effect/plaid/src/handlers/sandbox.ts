import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SandboxTransactionsCreateRequestSchema,
  SandboxTransactionsCreateResponseSchema,
  SandboxProcessorTokenCreateRequestSchema,
  SandboxProcessorTokenCreateResponseSchema,
  SandboxPublicTokenCreateRequestSchema,
  SandboxPublicTokenCreateResponseSchema,
  SandboxItemFireWebhookRequestSchema,
  SandboxItemFireWebhookResponseSchema,
  SandboxUserFireWebhookRequestSchema,
  SandboxUserFireWebhookResponseSchema,
  SandboxItemApplicationSeedRequestSchema,
  SandboxItemApplicationSeedResponseSchema,
  SandboxFdxConsentSeedRequestSchema,
  SandboxFdxConsentSeedResponseSchema,
  SandboxItemResetLoginRequestSchema,
  SandboxItemResetLoginResponseSchema,
  SandboxUserResetLoginRequestSchema,
  SandboxUserResetLoginResponseSchema,
  SandboxPaymentProfileResetLoginRequestSchema,
  SandboxPaymentProfileResetLoginResponseSchema,
  SandboxItemSetVerificationStatusRequestSchema,
  SandboxItemSetVerificationStatusResponseSchema,
  PlaidErrorSchema,
  SandboxBankTransferSimulateRequestSchema,
  SandboxTransferSimulateRequestSchema,
  SandboxTransferRefundSimulateRequestSchema,
  SandboxTransferLedgerDepositSimulateRequestSchema,
  SandboxTransferLedgerWithdrawSimulateRequestSchema,
  SandboxTransferSweepSimulateRequestSchema,
  SandboxTransferLedgerSimulateAvailableRequestSchema,
  SandboxTransferTestClockCreateRequestSchema,
  SandboxTransferTestClockAdvanceRequestSchema,
  SandboxTransferTestClockGetRequestSchema,
  SandboxTransferTestClockListRequestSchema,
  SandboxBankTransferSimulateResponseSchema,
  SandboxTransferSimulateResponseSchema,
  SandboxTransferRefundSimulateResponseSchema,
  SandboxTransferLedgerSimulateAvailableResponseSchema,
  SandboxTransferLedgerDepositSimulateResponseSchema,
  SandboxTransferLedgerWithdrawSimulateResponseSchema,
  SandboxTransferSweepSimulateResponseSchema,
  SandboxTransferTestClockCreateResponseSchema,
  SandboxTransferTestClockAdvanceResponseSchema,
  SandboxTransferTestClockGetResponseSchema,
  SandboxTransferTestClockListResponseSchema,
  SandboxBankTransferFireWebhookRequestSchema,
  SandboxBankTransferFireWebhookResponseSchema,
  SandboxTransferFireWebhookRequestSchema,
  SandboxTransferFireWebhookResponseSchema,
  SandboxIncomeFireWebhookRequestSchema,
  SandboxIncomeFireWebhookResponseSchema,
  SandboxBankIncomeFireWebhookRequestSchema,
  SandboxBankIncomeFireWebhookResponseSchema,
  SandboxCraCashflowUpdatesUpdateRequestSchema,
  SandboxCraCashflowUpdatesUpdateResponseSchema,
  SandboxCraServicingSimulateRequestSchema,
  SandboxCraServicingSimulateResponseSchema,
  SandboxOauthSelectAccountsRequestSchema,
  SandboxOauthSelectAccountsResponseSchema,
  SandboxPaymentSimulateRequestSchema,
  SandboxPaymentSimulateResponseSchema,
} from '../components'

export const sandboxHandler = new Hono()
  .post(
    '/sandbox/transactions/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create sandbox transactions',
      externalDocs: { url: '/api/sandbox/#sandboxtransactionscreate' },
      operationId: 'sandboxTransactionsCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxTransactionsCreateResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'm8MDnv9okwxFNBV' } } },
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)),
              examples: {
                too_many_transactions: {
                  value: {
                    error_type: 'INVALID_REQUEST',
                    error_code: 'INVALID_FIELD',
                    error_message: 'Too many transactions. Maximum of 10 transactions allowed.',
                    display_message: null,
                    status: 400,
                    request_id: 'm8MDnv9okwxFNBV',
                  },
                },
                invalid_dates: {
                  value: {
                    error_type: 'INVALID_REQUEST',
                    error_code: 'INVALID_FIELD',
                    error_message: 'date_posted must be within the last 730 days',
                    display_message: null,
                    status: 400,
                    request_id: 'm8MDnv9okwxFNBV',
                  },
                },
                invalid_account_id: {
                  value: {
                    error_type: 'INVALID_INPUT',
                    error_code: 'INVALID_ACCOUNT_ID',
                    error_message:
                      'could not find matching account. Verify that you are using a valid account_id',
                    display_message: null,
                    status: 400,
                    request_id: 'm8MDnv9okwxFNBV',
                  },
                },
              },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      description:
        "Use the `/sandbox/transactions/create` endpoint to create new transactions for an existing Item. This endpoint can be used to add up to 10 transactions to any Item at a time.\n\nThis endpoint can be used with any Item created in the Sandbox environment. Added transactions persist across subsequent calls to `/transactions/get` and `/transactions/sync`.\n\nEach transaction is added to the account named by its `account_id`. When `account_id` is omitted, the transaction is added to the Item's checking account, or, for a custom Sandbox user, to the first depository account listed in its `override_accounts`, or its first account if it has no depository account.",
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxTransactionsCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/processor_token/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create a test Item and processor token',
      externalDocs: { url: '/api/sandbox/#sandboxprocessor_tokencreate' },
      operationId: 'sandboxProcessorTokenCreate',
      description:
        'Use the `/sandbox/processor_token/create` endpoint to create a valid `processor_token` for an arbitrary institution ID and test credentials. The created `processor_token` corresponds to a new Sandbox Item. You can then use this `processor_token` with the `/processor/` API endpoints in Sandbox. You can also use `/sandbox/processor_token/create` with the [`user_custom` test username](https://plaid.com/docs/sandbox/user-custom) to generate a test account with custom data.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxProcessorTokenCreateResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    processor_token: 'processor-sandbox-b0e2c4ee-a763-4df5-bfe9-46a46bce993d',
                    request_id: 'Aim3b',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxProcessorTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/public_token/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create a test Item',
      externalDocs: { url: '/api/sandbox/#sandboxpublic_tokencreate' },
      operationId: 'sandboxPublicTokenCreate',
      description:
        "Use the `/sandbox/public_token/create` endpoint to create a valid `public_token`  for an arbitrary institution ID, initial products, and test credentials. The created `public_token` maps to a new Sandbox Item. You can then call `/item/public_token/exchange` to exchange the `public_token` for an `access_token` and perform all API actions. `/sandbox/public_token/create` can also be used with the [`user_custom` test username](https://plaid.com/docs/sandbox/user-custom) to generate a test account with custom data, or with Plaid's [pre-populated Sandbox test accounts](https://plaid.com/docs/sandbox/test-credentials/).",
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxPublicTokenCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    public_token: 'public-sandbox-b0e2c4ee-a763-4df5-bfe9-46a46bce993d',
                    request_id: 'Aim3b',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxPublicTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/fire_webhook',
    describeRoute({
      tags: ['plaid'],
      summary: 'Fire a test webhook',
      externalDocs: { url: '/api/sandbox/#sandboxitemfire_webhook' },
      operationId: 'sandboxItemFireWebhook',
      description:
        "The `/sandbox/item/fire_webhook` endpoint is used to test that code correctly handles webhooks. This endpoint can trigger the following webhooks:\n\n`DEFAULT_UPDATE`: Webhook to be fired for a given Sandbox Item simulating a default update event for the respective product as specified with the `webhook_type` in the request body. Valid Sandbox `DEFAULT_UPDATE` webhook types include: `AUTH`, `IDENTITY`, `TRANSACTIONS`, `INVESTMENTS_TRANSACTIONS`, `LIABILITIES`, `HOLDINGS`. If the Item does not support the product, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`NEW_ACCOUNTS_AVAILABLE`: Fired to indicate that a new account is available on the Item and you can launch update mode to request access to it.\n\n`SMS_MICRODEPOSITS_VERIFICATION`: Fired when a given Same-Day Micro-deposit Item is verified via SMS verification.\n\n`LOGIN_REPAIRED`: Fired when an Item recovers from the `ITEM_LOGIN_REQUIRED` without the user going through update mode in your app.\n\n`PENDING_DISCONNECT`: Fired when an Item will stop working in the near future (e.g. due to a planned bank migration) and must be sent through update mode to continue working.\n\n`CONSENT_UPDATED`: Fired when the user changes the consent duration at their institution and the Item's `consent_expiration_time` changes. Sandbox Items have no stored consent expiration, so the payload's `consent_expiration_time` is one year from the time the webhook is fired.\n\n`RECURRING_TRANSACTIONS_UPDATE`: Recurring Transactions webhook to be fired for a given Sandbox Item. If your client is not enabled for Recurring Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`SYNC_UPDATES_AVAILABLE`: Transactions webhook to be fired for a given Sandbox Item.  If your client is not enabled for Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`PRODUCT_READY`: Assets webhook to be fired when a given asset report has been successfully generated. If the Item does not support Assets, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`ERROR`: Assets webhook to be fired when asset report generation has failed. If the Item does not support Assets, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`USER_PERMISSION_REVOKED`: Indicates an end user has revoked the permission that they previously granted to access an Item. May not always fire upon revocation, as some institutions' consent portals do not trigger this webhook. Upon receiving this webhook, it is recommended to delete any stored data from Plaid associated with the account or Item.\n\n`USER_ACCOUNT_REVOKED`: Fired when an end user has revoked access to their account on the Data Provider's portal. This webhook is currently sent only for Chase, PNC, and Truist Items, but may be sent in the future for other financial institutions. Upon receiving this webhook, it is recommended to delete any stored data from Plaid associated with the account or Item.\n\nNote that this endpoint is provided for developer ease-of-use and is not required for testing webhooks; webhooks will also fire in Sandbox under the same conditions that they would in Production (except for webhooks of type `TRANSFER`).",
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxItemFireWebhookResponseSchema)),
              examples: {
                'example-1': { value: { webhook_fired: true, request_id: '1vwmF5TBQwiqfwP' } },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxItemFireWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/user/fire_webhook',
    describeRoute({
      tags: ['plaid'],
      summary: 'Fire a test user webhook',
      externalDocs: { url: '/api/sandbox/#sandboxuserfire_webhook' },
      operationId: 'sandboxUserFireWebhook',
      description:
        '`/sandbox/user/fire_webhook` functions the same as `/sandbox/item/fire_webhook`, but fires webhooks associated with a user rather than an Item. This endpoint can trigger the following webhooks:\n\n`USER_CHECK_REPORT_READY`: Fired when a Check Report is ready to be retrieved.\n\n`USER_CHECK_REPORT_FAILED`: Fired when a Check Report has failed to generate.\n\n`CHECK_REPORT_READY` / `CHECK_REPORT_FAILED`: The equivalents of the above for integrations that predate the [New User APIs](https://plaid.com/docs/api/users/user-apis).\n\nNote that this endpoint is provided for developer ease-of-use and is not required for testing webhooks; webhooks will also fire in Sandbox under the same conditions that they would in Production.',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxUserFireWebhookResponseSchema)),
              examples: {
                'example-1': { value: { webhook_fired: true, request_id: '1vwmF5TBQwiqfwP' } },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxUserFireWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/reset_login',
    describeRoute({
      tags: ['plaid'],
      summary: 'Force a Sandbox Item into an error state',
      externalDocs: { url: '/api/sandbox/#sandboxitemreset_login' },
      operationId: 'sandboxItemResetLogin',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxItemResetLoginResponseSchema)),
              examples: {
                'example-1': { value: { reset_login: true, request_id: 'm8MDnv9okwxFNBV' } },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        "`/sandbox/item/reset_login` forces an Item into an `ITEM_LOGIN_REQUIRED` state in order to simulate an Item whose login is no longer valid. This makes it easy to test Link's [update mode](https://plaid.com/docs/link/update-mode) flow in the Sandbox environment.  After calling `/sandbox/item/reset_login`, you can then use Plaid Link update mode to restore the Item to a good state. An `ITEM_LOGIN_REQUIRED` webhook will also be fired after a call to this endpoint, if one is associated with the Item.\nIn the Sandbox, Items will transition to an `ITEM_LOGIN_REQUIRED` error state automatically after 30 days, even if this endpoint is not called.",
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxItemResetLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/application/seed',
    describeRoute({
      tags: ['plaid'],
      summary: 'Seed a connected application for a Permissions Manager sandbox item',
      operationId: 'sandboxItemApplicationSeed',
      description:
        "`/sandbox/item/application/seed` creates a test connected application on an existing Permissions Manager Item's login. The seeded application will appear in subsequent calls to `/item/application/list`.\n\nThe `access_token` must belong to a Permissions Manager Item created via `/item/import` in Sandbox. The `application_id` identifies the application to seed as a connected app. To disconnect a seeded application, use `/item/application/unlink`.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxItemApplicationSeedResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    item_id: '9xGbdRaG3gianaxoELGpILQ7drV3RnclMGdKJ',
                    request_id: 'm8MDnv9okwxFNBV',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxItemApplicationSeedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/fdx/consent/seed',
    describeRoute({
      tags: ['plaid'],
      summary: 'Seed an FDX consent grant for a sandbox data partner',
      operationId: 'sandboxFdxConsentSeed',
      description:
        "`/sandbox/fdx/consent/seed` creates a test FDX consent grant (and a backing Item) for a data provider's customer in Sandbox, so the FDX Consent API endpoints can be exercised end-to-end without a live data provider connection.\n\n`customer_id` is the data provider's identifier for the end user and `application_id` identifies the data recipient application the consent is granted to; both are required. Optionally provide `consent_id` (a UUIDv4) to control the seeded grant's identifier; one is generated when omitted. The seeded grant is returned by `/fdx/consents` and `/fdx/consents/{consentId}`, and can be revoked via `/fdx/consents/{consentId}/revocation`.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxFdxConsentSeedResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    consent_id: '9cfe04b5-6d04-45ce-897e-45f2580bf013',
                    request_id: 'm8MDnv9okwxFNBV',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxFdxConsentSeedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/set_verification_status',
    describeRoute({
      tags: ['plaid'],
      summary: 'Set verification status for Sandbox account',
      externalDocs: { url: '/api/sandbox/#sandboxitemset_verification_status' },
      operationId: 'sandboxItemSetVerificationStatus',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxItemSetVerificationStatusResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: '1vwmF5TBQwiqfwP' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/sandbox/item/set_verification_status` endpoint can be used to change the verification status of an Item in the Sandbox in order to simulate the Automated Micro-deposit flow.\n\nFor more information on testing Automated Micro-deposits in Sandbox, see [Auth full coverage testing](https://plaid.com/docs/auth/coverage/testing#).',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxItemSetVerificationStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/user/reset_login',
    describeRoute({
      tags: ['plaid'],
      summary: 'Force item(s) for a Sandbox User into an error state',
      externalDocs: { url: '/api/sandbox/#sandboxuserreset_login' },
      operationId: 'sandboxUserResetLogin',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxUserResetLoginResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'n7XQnv8ozwyFPBC' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        "`/sandbox/user/reset_login` functions the same as `/sandbox/item/reset_login`, but will modify Items related to a User. This endpoint forces each Item into an `ITEM_LOGIN_REQUIRED` state in order to simulate an Item whose login is no longer valid. This makes it easy to test Link's [update mode](https://plaid.com/docs/link/update-mode) flow in the Sandbox environment.  After calling `/sandbox/user/reset_login`, you can then use Plaid Link update mode to restore Items associated with the User to a good state. An `ITEM_LOGIN_REQUIRED` webhook will also be fired after a call to this endpoint, if one is associated with the Item.\nIn the Sandbox, Items will transition to an `ITEM_LOGIN_REQUIRED` error state automatically after 30 days, even if this endpoint is not called.",
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxUserResetLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/bank_transfer/simulate',
    describeRoute({
      summary: '(Deprecated) Simulate a bank transfer event in Sandbox',
      deprecated: true,
      tags: ['plaid'],
      externalDocs: { url: '/bank-transfers/reference/#sandboxbank_transfersimulate' },
      operationId: 'sandboxBankTransferSimulate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxBankTransferSimulateResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: 'LmHYMwBhZUvsM03' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/bank_transfer/simulate` endpoint to simulate a bank transfer event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/bank_transfer/event/sync` or `/bank_transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxBankTransferSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/sweep/simulate',
    describeRoute({
      summary: 'Simulate creating a sweep',
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxtransfersweepsimulate' },
      operationId: 'sandboxTransferSweepSimulate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxTransferSweepSimulateResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    sweep: {
                      id: 'd5394a4d-0b04-4a02-9f4a-7ca5c0f52f9d',
                      funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      created: '2020-08-06T17:27:15Z',
                      amount: '12.34',
                      iso_currency_code: 'USD',
                      settled: null,
                      network_trace_id: null,
                    },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/transfer/sweep/simulate` endpoint to create a sweep and associated events in the Sandbox environment. Upon calling this endpoint, all transfers with a sweep status of `swept` will become `swept_settled`, all `posted` or `pending` transfers with a sweep status of `unswept` will become `swept`, and all `returned` transfers with a sweep status of `swept` will become `return_swept`.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxTransferSweepSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/simulate',
    describeRoute({
      summary: 'Simulate a transfer event in Sandbox',
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxtransfersimulate' },
      operationId: 'sandboxTransferSimulate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxTransferSimulateResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/transfer/simulate` endpoint to simulate a transfer event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/transfer/event/sync` or `/transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxTransferSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/refund/simulate',
    describeRoute({
      summary: 'Simulate a refund event in Sandbox',
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxtransferrefundsimulate' },
      operationId: 'sandboxTransferRefundSimulate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxTransferRefundSimulateResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/transfer/refund/simulate` endpoint to simulate a refund event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/transfer/event/sync` or `/transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxTransferRefundSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/ledger/simulate_available',
    describeRoute({
      summary: 'Simulate converting pending balance to available balance',
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxtransferledgersimulate_available' },
      operationId: 'sandboxTransferLedgerSimulateAvailable',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxTransferLedgerSimulateAvailableResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/transfer/ledger/simulate_available` endpoint to simulate converting pending balance to available balance for all originators in the Sandbox environment.',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SandboxTransferLedgerSimulateAvailableRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/ledger/deposit/simulate',
    describeRoute({
      summary: 'Simulate a ledger deposit event in Sandbox',
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxtransferledgerdepositsimulate' },
      operationId: 'sandboxTransferLedgerDepositSimulate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxTransferLedgerDepositSimulateResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/transfer/ledger/deposit/simulate` endpoint to simulate a ledger deposit event in the Sandbox environment.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxTransferLedgerDepositSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/ledger/withdraw/simulate',
    describeRoute({
      summary: 'Simulate a ledger withdraw event in Sandbox',
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxtransferledgerwithdrawsimulate' },
      operationId: 'sandboxTransferLedgerWithdrawSimulate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxTransferLedgerWithdrawSimulateResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/transfer/ledger/withdraw/simulate` endpoint to simulate a ledger withdraw event in the Sandbox environment.',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SandboxTransferLedgerWithdrawSimulateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/fire_webhook',
    describeRoute({
      summary: 'Manually fire a Transfer webhook',
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxtransferfire_webhook' },
      operationId: 'sandboxTransferFireWebhook',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxTransferFireWebhookResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/transfer/fire_webhook` endpoint to manually trigger a `TRANSFER_EVENTS_UPDATE` webhook in the Sandbox environment.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxTransferFireWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/create',
    describeRoute({
      summary: 'Create a test clock',
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxtransfertest_clockcreate' },
      operationId: 'sandboxTransferTestClockCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxTransferTestClockCreateResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    test_clock: {
                      test_clock_id: 'b33a6eda-5e97-5d64-244a-a9274110151c',
                      virtual_time: '2006-01-02T15:04:05Z',
                    },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/transfer/test_clock/create` endpoint to create a `test_clock` in the Sandbox environment.\n\nA test clock object represents an independent timeline and has a `virtual_time` field indicating the current timestamp of the timeline. Test clocks are used for testing recurring transfers in Sandbox.\n\nA test clock can be associated with up to 5 recurring transfers.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxTransferTestClockCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/advance',
    describeRoute({
      summary: 'Advance a test clock',
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxtransfertest_clockadvance' },
      operationId: 'sandboxTransferTestClockAdvance',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxTransferTestClockAdvanceResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/transfer/test_clock/advance` endpoint to advance a `test_clock` in the Sandbox environment.\n\nA test clock object represents an independent timeline and has a `virtual_time` field indicating the current timestamp of the timeline. A test clock can be advanced by incrementing `virtual_time`, but may never go back to a lower `virtual_time`.\n\nIf a test clock is advanced, we will simulate the changes that ought to occur during the time that elapsed.\n\nFor example, a client creates a weekly recurring transfer with a test clock set at t. When the client advances the test clock by setting `virtual_time` = t + 15 days, 2 new originations should be created, along with the webhook events.\n\nThe advancement of the test clock from its current `virtual_time` should be limited such that there are no more than 20 originations resulting from the advance operation on each `recurring_transfer` associated with the `test_clock`.\n\nFor example, if the recurring transfer associated with this test clock originates once every 4 weeks, you can advance the `virtual_time` up to 80 weeks on each API call.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxTransferTestClockAdvanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/get',
    describeRoute({
      summary: 'Get a test clock',
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxtransfertest_clockget' },
      operationId: 'sandboxTransferTestClockGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxTransferTestClockGetResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    test_clock: {
                      test_clock_id: 'b33a6eda-5e97-5d64-244a-a9274110151c',
                      virtual_time: '2006-01-02T15:04:05Z',
                    },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/transfer/test_clock/get` endpoint to get a `test_clock` in the Sandbox environment.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxTransferTestClockGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/list',
    describeRoute({
      summary: 'List test clocks',
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxtransfertest_clocklist' },
      operationId: 'sandboxTransferTestClockList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxTransferTestClockListResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    test_clocks: [
                      {
                        test_clock_id: 'a33a6eda-5e97-5d64-244a-a9274110152d',
                        virtual_time: '2006-02-02T15:04:05Z',
                      },
                      {
                        test_clock_id: 'b33a6eda-5e97-5d64-244a-a9274110151c',
                        virtual_time: '2006-01-02T15:04:05Z',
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/transfer/test_clock/list` endpoint to see a list of all your test clocks in the Sandbox environment, by descending `virtual_time`. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired test clocks.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxTransferTestClockListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/payment_profile/reset_login',
    describeRoute({
      deprecated: true,
      tags: ['plaid'],
      summary: 'Reset the login of a Payment Profile',
      externalDocs: { url: '/api/sandbox/#sandboxpayment_profilereset_login' },
      operationId: 'sandboxPaymentProfileResetLogin',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxPaymentProfileResetLoginResponseSchema),
              ),
              examples: {
                'example-1': { value: { reset_login: true, request_id: 'm8MDnv9okwxFNBV' } },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        '`/sandbox/payment_profile/reset_login` forces a Payment Profile into a state where the login is no longer valid. This makes it easy to test update mode for Payment Profile in the Sandbox environment.\n\n After calling `/sandbox/payment_profile/reset_login`, calls to the `/transfer/authorization/create` with the Payment Profile will result in a `decision_rationale` `PAYMENT_PROFILE_LOGIN_REQUIRED`. You can then use update mode for Payment Profile to restore it into a good state.\n\n In order to invoke this endpoint, you must first [create a Payment Profile](https://plaid.com/docs/transfer/add-to-app/#create-a-payment-profile-optional) and [go through the Link flow](https://plaid.com/docs/transfer/add-to-app/#create-a-link-token).',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxPaymentProfileResetLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/payment/simulate',
    describeRoute({
      tags: ['plaid'],
      summary: 'Simulate a payment event in Sandbox',
      externalDocs: { url: '/api/sandbox/#sandboxpaymentsimulate' },
      operationId: 'sandboxPaymentSimulate',
      description:
        'Use the `/sandbox/payment/simulate` endpoint to simulate various payment events in the Sandbox environment. This endpoint will trigger the corresponding payment status webhook.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxPaymentSimulateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    request_id: 'm8MDnv9okwxFNBV',
                    old_status: 'PAYMENT_STATUS_INPUT_NEEDED',
                    new_status: 'PAYMENT_STATUS_INITIATED',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxPaymentSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/bank_transfer/fire_webhook',
    describeRoute({
      summary: '(Deprecated) Manually fire a Bank Transfer webhook',
      deprecated: true,
      tags: ['plaid'],
      externalDocs: { url: '/bank-transfers/reference/#sandboxbank_transferfire_webhook' },
      operationId: 'sandboxBankTransferFireWebhook',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxBankTransferFireWebhookResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/bank_transfer/fire_webhook` endpoint to manually trigger a Bank Transfers webhook in the Sandbox environment.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxBankTransferFireWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/income/fire_webhook',
    describeRoute({
      summary: 'Manually fire an Income webhook',
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxincomefire_webhook' },
      operationId: 'sandboxIncomeFireWebhook',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxIncomeFireWebhookResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/income/fire_webhook` endpoint to manually trigger a Payroll or Document Income webhook in the Sandbox environment.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxIncomeFireWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/bank_income/fire_webhook',
    describeRoute({
      summary: '(Deprecated) Manually fire a Bank Income webhook in Sandbox',
      deprecated: true,
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxbankincomefire_webhook' },
      operationId: 'sandboxBankIncomeFireWebhook',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxBankIncomeFireWebhookResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/bank_income/fire_webhook` endpoint to manually trigger a Bank Income webhook in the Sandbox environment.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxBankIncomeFireWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/cra/cashflow_updates/update',
    describeRoute({
      summary: 'Trigger an update for Cash Flow Updates',
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxcracashflow_updatesupdate' },
      operationId: 'sandboxCraCashflowUpdatesUpdate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxCraCashflowUpdatesUpdateResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/cra/cashflow_updates/update` endpoint to manually trigger an update for the legacy Cash Flow Updates product in the Sandbox environment. To simulate a report generation for a CRA Servicing subscription, use `/sandbox/cra/servicing/simulate`.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxCraCashflowUpdatesUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/cra/servicing/simulate',
    describeRoute({
      summary: 'Simulate a CRA Servicing report',
      tags: ['plaid'],
      externalDocs: { url: '/api/sandbox/#sandboxcraservicingsimulate' },
      operationId: 'sandboxCraServicingSimulate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SandboxCraServicingSimulateResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    report_id: 'cra-report-sandbox-5f8e1c2a-2b3c-4d5e-6f70-8a9b0c1d2e3f',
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/sandbox/cra/servicing/simulate` endpoint to synchronously seed a CRA Servicing report in the Sandbox environment and return a `report_id` that can be fetched via `/cra/check_report/base_report/get` or `/cra/check_report/income_insights/get`. This endpoint also fires a `CRA_REPORT_UPDATED` webhook, mirroring the notification a live subscription would emit.',
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxCraServicingSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/oauth/select_accounts',
    describeRoute({
      summary: 'Save the selected accounts when connecting to the Platypus OAuth institution',
      description: 'Save the selected accounts when connecting to the Platypus OAuth institution',
      tags: ['plaid'],
      operationId: 'sandboxOauthSelectAccounts',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxOauthSelectAccountsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SandboxOauthSelectAccountsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
