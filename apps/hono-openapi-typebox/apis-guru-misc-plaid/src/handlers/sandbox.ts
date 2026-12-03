import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  SandboxBankTransferFireWebhookRequestSchema,
  SandboxBankTransferFireWebhookResponseSchema,
  SandboxBankTransferSimulateRequestSchema,
  SandboxBankTransferSimulateResponseSchema,
  SandboxIncomeFireWebhookRequestSchema,
  SandboxIncomeFireWebhookResponseSchema,
  SandboxItemFireWebhookRequestSchema,
  SandboxItemFireWebhookResponseSchema,
  SandboxItemResetLoginRequestSchema,
  SandboxItemResetLoginResponseSchema,
  SandboxItemSetVerificationStatusRequestSchema,
  SandboxItemSetVerificationStatusResponseSchema,
  SandboxOauthSelectAccountsRequestSchema,
  SandboxOauthSelectAccountsResponseSchema,
  SandboxPaymentProfileResetLoginRequestSchema,
  SandboxPaymentProfileResetLoginResponseSchema,
  SandboxProcessorTokenCreateRequestSchema,
  SandboxProcessorTokenCreateResponseSchema,
  SandboxPublicTokenCreateRequestSchema,
  SandboxPublicTokenCreateResponseSchema,
  SandboxTransferFireWebhookRequestSchema,
  SandboxTransferFireWebhookResponseSchema,
  SandboxTransferRepaymentSimulateRequestSchema,
  SandboxTransferRepaymentSimulateResponseSchema,
  SandboxTransferSimulateRequestSchema,
  SandboxTransferSimulateResponseSchema,
  SandboxTransferSweepSimulateRequestSchema,
  SandboxTransferSweepSimulateResponseSchema,
  SandboxTransferTestClockAdvanceRequestSchema,
  SandboxTransferTestClockAdvanceResponseSchema,
  SandboxTransferTestClockCreateRequestSchema,
  SandboxTransferTestClockCreateResponseSchema,
  SandboxTransferTestClockGetRequestSchema,
  SandboxTransferTestClockGetResponseSchema,
  SandboxTransferTestClockListRequestSchema,
  SandboxTransferTestClockListResponseSchema,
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

export const sandboxHandler = new Hono()
  .post(
    '/sandbox/bank_transfer/fire_webhook',
    describeRoute({
      description:
        'Use the `/sandbox/bank_transfer/fire_webhook` endpoint to manually trigger a Bank Transfers webhook in the Sandbox environment.',
      externalDocs: { url: '/bank-transfers/reference/#sandboxbank_transferfire_webhook' },
      operationId: 'sandboxBankTransferFireWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
              schema: resolver(toStandardSchemaV1(SandboxBankTransferFireWebhookResponseSchema)),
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
      summary: 'Manually fire a Bank Transfer webhook',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxBankTransferFireWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/bank_transfer/simulate',
    describeRoute({
      description:
        'Use the `/sandbox/bank_transfer/simulate` endpoint to simulate a bank transfer event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/bank_transfer/event/sync` or `/bank_transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.',
      externalDocs: { url: '/bank-transfers/reference/#sandboxbank_transfersimulate' },
      operationId: 'sandboxBankTransferSimulate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'LmHYMwBhZUvsM03' } } },
              schema: resolver(toStandardSchemaV1(SandboxBankTransferSimulateResponseSchema)),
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
      summary: 'Simulate a bank transfer event in Sandbox',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxBankTransferSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/income/fire_webhook',
    describeRoute({
      description:
        'Use the `/sandbox/income/fire_webhook` endpoint to manually trigger an Income webhook in the Sandbox environment.',
      externalDocs: { url: '/api/sandbox/#sandboxincomefire_webhook' },
      operationId: 'sandboxIncomeFireWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
              schema: resolver(toStandardSchemaV1(SandboxIncomeFireWebhookResponseSchema)),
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
      summary: 'Manually fire an Income webhook',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxIncomeFireWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/fire_webhook',
    describeRoute({
      description:
        'The `/sandbox/item/fire_webhook` endpoint is used to test that code correctly handles webhooks. This endpoint can trigger the following webhooks:\n\n`DEFAULT_UPDATE`: Transactions update webhook to be fired for a given Sandbox Item. If the Item does not support Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`NEW_ACCOUNTS_AVAILABLE`: Webhook to be fired for a given Sandbox Item created with Account Select v2.\n\n`AUTH_DATA_UPDATE`: Webhook to be fired for a given Sandbox Item created with Auth as an enabled product.\n\n`RECURRING_TRANSACTIONS_UPDATE`: Recurring Transactions webhook to be fired for a given Sandbox Item. If the Item does not support Recurring Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`SYNC_UPDATES_AVAILABLE`: Transactions webhook to be fired for a given Sandbox Item.  If the Item does not support Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\nNote that this endpoint is provided for developer ease-of-use and is not required for testing webhooks; webhooks will also fire in Sandbox under the same conditions that they would in Production or Development.',
      externalDocs: { url: '/api/sandbox/#sandboxitemfire_webhook' },
      operationId: 'sandboxItemFireWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: { request_id: '1vwmF5TBQwiqfwP', webhook_fired: true } },
              },
              schema: resolver(toStandardSchemaV1(SandboxItemFireWebhookResponseSchema)),
            },
          },
          description: 'success',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Fire a test webhook',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxItemFireWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/reset_login',
    describeRoute({
      description:
        "`/sandbox/item/reset_login/` forces an Item into an `ITEM_LOGIN_REQUIRED` state in order to simulate an Item whose login is no longer valid. This makes it easy to test Link's [update mode](https://plaid.com/docs/link/update-mode) flow in the Sandbox environment.  After calling `/sandbox/item/reset_login`, You can then use Plaid Link update mode to restore the Item to a good state. An `ITEM_LOGIN_REQUIRED` webhook will also be fired after a call to this endpoint, if one is associated with the Item.\n\n\nIn the Sandbox, Items will transition to an `ITEM_LOGIN_REQUIRED` error state automatically after 30 days, even if this endpoint is not called.",
      externalDocs: { url: '/api/sandbox/#sandboxitemreset_login' },
      operationId: 'sandboxItemResetLogin',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: { request_id: 'm8MDnv9okwxFNBV', reset_login: true } },
              },
              schema: resolver(toStandardSchemaV1(SandboxItemResetLoginResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Force a Sandbox Item into an error state',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxItemResetLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/set_verification_status',
    describeRoute({
      description:
        'The `/sandbox/item/set_verification_status` endpoint can be used to change the verification status of an Item in in the Sandbox in order to simulate the Automated Micro-deposit flow.\n\nNote that not all Plaid developer accounts are enabled for micro-deposit based verification by default. Your account must be enabled for this feature in order to test it in Sandbox. To enable this features or check your status, contact your account manager or [submit a product access Support ticket](https://dashboard.plaid.com/support/new/product-and-development/product-troubleshooting/request-product-access).\n\nFor more information on testing Automated Micro-deposits in Sandbox, see [Auth full coverage testing](https://plaid.com/docs/auth/coverage/testing#).',
      externalDocs: { url: '/api/sandbox/#sandboxitemset_verification_status' },
      operationId: 'sandboxItemSetVerificationStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: '1vwmF5TBQwiqfwP' } } },
              schema: resolver(toStandardSchemaV1(SandboxItemSetVerificationStatusResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Set verification status for Sandbox account',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxItemSetVerificationStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/oauth/select_accounts',
    describeRoute({
      description: 'Save the selected accounts when connecting to the Platypus Oauth institution',
      operationId: 'sandboxOauthSelectAccounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SandboxOauthSelectAccountsResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Save the selected accounts when connecting to the Platypus Oauth institution',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxOauthSelectAccountsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/payment_profile/reset_login',
    describeRoute({
      description:
        '`/sandbox/payment_profile/reset_login/` forces a Payment Profile into a state where the login is no longer valid. This makes it easy to test update mode for Payment Profile in the Sandbox environment.\n\n After calling `/sandbox/payment_profile/reset_login`, calls to the `/transfer/authorization/create` with the Payment Profile will result in a `decision_rationale` `PAYMENT_PROFILE_LOGIN_REQUIRED`. You can then use update mode for Payment Profile to restore it into a good state.\n\n In order to invoke this endpoint, you must first [create a Payment Profile](https://plaid.com/docs/transfer/add-to-app/#create-a-payment-profile-optional) and [go through the Link flow](https://plaid.com/docs/transfer/add-to-app/#create-a-link-token).',
      externalDocs: { url: '/api/sandbox/#sandboxpayment_profilereset_login' },
      operationId: 'sandboxPaymentProfileResetLogin',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: { request_id: 'm8MDnv9okwxFNBV', reset_login: true } },
              },
              schema: resolver(toStandardSchemaV1(SandboxPaymentProfileResetLoginResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Reset the login of a Payment Profile',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxPaymentProfileResetLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/processor_token/create',
    describeRoute({
      description:
        'Use the `/sandbox/processor_token/create` endpoint to create a valid `processor_token` for an arbitrary institution ID and test credentials. The created `processor_token` corresponds to a new Sandbox Item. You can then use this `processor_token` with the `/processor/` API endpoints in Sandbox. You can also use `/sandbox/processor_token/create` with the [`user_custom` test username](https://plaid.com/docs/sandbox/user-custom) to generate a test account with custom data.',
      externalDocs: { url: '/api/sandbox/#sandboxprocessor_tokencreate' },
      operationId: 'sandboxProcessorTokenCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    processor_token: 'processor-sandbox-b0e2c4ee-a763-4df5-bfe9-46a46bce993d',
                    request_id: 'Aim3b',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SandboxProcessorTokenCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Create a test Item and processor token',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxProcessorTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/public_token/create',
    describeRoute({
      description:
        'Use the `/sandbox/public_token/create` endpoint to create a valid `public_token`  for an arbitrary institution ID, initial products, and test credentials. The created `public_token` maps to a new Sandbox Item. You can then call `/item/public_token/exchange` to exchange the `public_token` for an `access_token` and perform all API actions. `/sandbox/public_token/create` can also be used with the [`user_custom` test username](https://plaid.com/docs/sandbox/user-custom) to generate a test account with custom data. `/sandbox/public_token/create` cannot be used with OAuth institutions.',
      externalDocs: { url: '/api/sandbox/#sandboxpublic_tokencreate' },
      operationId: 'sandboxPublicTokenCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    public_token: 'public-sandbox-b0e2c4ee-a763-4df5-bfe9-46a46bce993d',
                    request_id: 'Aim3b',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SandboxPublicTokenCreateResponseSchema)),
            },
          },
          description: 'success',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Create a test Item',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxPublicTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/fire_webhook',
    describeRoute({
      description:
        'Use the `/sandbox/transfer/fire_webhook` endpoint to manually trigger a Transfer webhook in the Sandbox environment.',
      externalDocs: { url: '/api/sandbox/#sandboxtransferfire_webhook' },
      operationId: 'sandboxTransferFireWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
              schema: resolver(toStandardSchemaV1(SandboxTransferFireWebhookResponseSchema)),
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
      summary: 'Manually fire a Transfer webhook',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxTransferFireWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/repayment/simulate',
    describeRoute({
      description:
        'Use the `/sandbox/transfer/repayment/simulate` endpoint to trigger the creation of a repayment. As a side effect of calling this route, a repayment is created that includes all unreimbursed returns of guaranteed transfers. If there are no such returns, an 400 error is returned.',
      externalDocs: { url: '/api/sandbox/#sandboxtransferrepaymentsimulate' },
      operationId: 'sandboxTransferRepaymentSimulate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: '4vAbY6XyqqoPQLB' } } },
              schema: resolver(toStandardSchemaV1(SandboxTransferRepaymentSimulateResponseSchema)),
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
      summary: 'Trigger the creation of a repayment',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxTransferRepaymentSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/simulate',
    describeRoute({
      description:
        'Use the `/sandbox/transfer/simulate` endpoint to simulate a transfer event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/transfer/event/sync` or `/transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.',
      externalDocs: { url: '/api/sandbox/#sandboxtransfersimulate' },
      operationId: 'sandboxTransferSimulate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
              schema: resolver(toStandardSchemaV1(SandboxTransferSimulateResponseSchema)),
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
      summary: 'Simulate a transfer event in Sandbox',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxTransferSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/sweep/simulate',
    describeRoute({
      description:
        'Use the `/sandbox/transfer/sweep/simulate` endpoint to create a sweep and associated events in the Sandbox environment. Upon calling this endpoint, all `posted` or `pending` transfers with a sweep status of `unswept` will become `swept`, and all `returned` transfers with a sweep status of `swept` will become `return_swept`.',
      externalDocs: { url: '/api/sandbox/#sandboxtransfersweepsimulate' },
      operationId: 'sandboxTransferSweepSimulate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'mdqfuVxeoza6mhu',
                    sweep: {
                      amount: '12.34',
                      created: '2020-08-06T17:27:15Z',
                      funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      id: 'd5394a4d-0b04-4a02-9f4a-7ca5c0f52f9d',
                      iso_currency_code: 'USD',
                      settled: '2020-08-07',
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SandboxTransferSweepSimulateResponseSchema)),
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
      summary: 'Simulate creating a sweep',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxTransferSweepSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/advance',
    describeRoute({
      description:
        'Use the `/sandbox/transfer/test_clock/advance` endpoint to advance a `test_clock` in the Sandbox environment.\n\nA test clock object represents an independent timeline and has a `virtual_time` field indicating the current timestamp of the timeline. A test clock can be advanced by incrementing `virtual_time`, but may never go back to a lower `virtual_time`.\n\nIf a test clock is advanced, we will simulate the changes that ought to occur during the time that elapsed.\nFor instance, a client creates a weekly recurring transfer with a test clock set at t. When the client advances the test clock by setting `virtual_time` = t + 15 days, 2 new originations should be created, along with the webhook events.\n\nThe advancement of the test clock from its current `virtual_time` should be limited such that there are no more than 20 originations resulting from the advance operation on each `recurring_transfer` associated with the `test_clock`.\nFor instance, if the recurring transfer associated with this test clock originates once every 4 weeks, you can advance the `virtual_time` up to 80 weeks on each API call.',
      externalDocs: { url: '/api/sandbox/#sandboxtransfertest_clockadvance' },
      operationId: 'sandboxTransferTestClockAdvance',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
              schema: resolver(toStandardSchemaV1(SandboxTransferTestClockAdvanceResponseSchema)),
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
      summary: 'Advance a test clock',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxTransferTestClockAdvanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/create',
    describeRoute({
      description:
        'Use the `/sandbox/transfer/test_clock/create` endpoint to create a `test_clock` in the Sandbox environment.\n\nA test clock object represents an independent timeline and has a `virtual_time` field indicating the current timestamp of the timeline. Test clocks are used for testing recurring transfers in Sandbox.\n\nA test clock can be associated with up to 5 recurring transfers.',
      externalDocs: { url: '/api/sandbox/#sandboxtransfertest_clockcreate' },
      operationId: 'sandboxTransferTestClockCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'mdqfuVxeoza6mhu',
                    test_clock: {
                      test_clock_id: 'b33a6eda-5e97-5d64-244a-a9274110151c',
                      virtual_time: '2006-01-02T15:04:05Z',
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SandboxTransferTestClockCreateResponseSchema)),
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
      summary: 'Create a test clock',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxTransferTestClockCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/get',
    describeRoute({
      description:
        'Use the `/sandbox/transfer/test_clock/get` endpoint to get a `test_clock` in the Sandbox environment.',
      externalDocs: { url: '/api/sandbox/#sandboxtransfertest_clockget' },
      operationId: 'sandboxTransferTestClockGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'mdqfuVxeoza6mhu',
                    test_clock: {
                      test_clock_id: 'b33a6eda-5e97-5d64-244a-a9274110151c',
                      virtual_time: '2006-01-02T15:04:05Z',
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SandboxTransferTestClockGetResponseSchema)),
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
      summary: 'Get a test clock',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxTransferTestClockGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/list',
    describeRoute({
      description:
        'Use the `/sandbox/transfer/test_clock/list` endpoint to see a list of all your test clocks in the Sandbox environment, by ascending `virtual_time`. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired test clocks.',
      externalDocs: { url: '/api/sandbox/#sandboxtransfertest_clocklist' },
      operationId: 'sandboxTransferTestClockList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'mdqfuVxeoza6mhu',
                    test_clocks: [
                      {
                        test_clock_id: 'b33a6eda-5e97-5d64-244a-a9274110151c',
                        virtual_time: '2006-01-02T15:04:05Z',
                      },
                      {
                        test_clock_id: 'a33a6eda-5e97-5d64-244a-a9274110152d',
                        virtual_time: '2006-02-02T15:04:05Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SandboxTransferTestClockListResponseSchema)),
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
      summary: 'List test clocks',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SandboxTransferTestClockListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
