import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PlaidErrorSchema,
  TransferGetRequestSchema,
  TransferRecurringGetRequestSchema,
  TransferGetResponseSchema,
  TransferRecurringGetResponseSchema,
  TransferAuthorizationCreateRequestSchema,
  TransferAuthorizationCancelRequestSchema,
  TransferCapabilitiesGetRequestSchema,
  TransferConfigurationGetRequestSchema,
  TransferMetricsGetRequestSchema,
  TransferCreateRequestSchema,
  TransferRecurringCreateRequestSchema,
  TransferAuthorizationCreateResponseSchema,
  TransferAuthorizationCancelResponseSchema,
  TransferCapabilitiesGetResponseSchema,
  TransferConfigurationGetResponseSchema,
  TransferMetricsGetResponseSchema,
  TransferCreateResponseSchema,
  TransferRecurringCreateResponseSchema,
  TransferListRequestSchema,
  TransferRecurringListRequestSchema,
  TransferListResponseSchema,
  TransferRecurringListResponseSchema,
  TransferCancelRequestSchema,
  TransferRecurringCancelRequestSchema,
  TransferCancelResponseSchema,
  TransferRecurringCancelResponseSchema,
  TransferEventListRequestSchema,
  TransferLedgerEventListRequestSchema,
  TransferLedgerEventListResponseSchema,
  TransferEventListResponseSchema,
  TransferEventSyncRequestSchema,
  TransferEventSyncResponseSchema,
  TransferSweepGetRequestSchema,
  TransferSweepGetResponseSchema,
  TransferSweepListRequestSchema,
  TransferSweepListResponseSchema,
  TransferBalanceGetRequestSchema,
  TransferBalanceGetResponseSchema,
  TransferLedgerGetRequestSchema,
  TransferLedgerGetResponseSchema,
  TransferLedgerDistributeRequestSchema,
  TransferLedgerDistributeResponseSchema,
  TransferLedgerDepositRequestSchema,
  TransferLedgerWithdrawRequestSchema,
  TransferLedgerDepositResponseSchema,
  TransferLedgerWithdrawResponseSchema,
  TransferOriginatorFundingAccountUpdateRequestSchema,
  TransferOriginatorFundingAccountUpdateResponseSchema,
  TransferOriginatorFundingAccountCreateRequestSchema,
  TransferOriginatorFundingAccountCreateResponseSchema,
  TransferMigrateAccountRequestSchema,
  TransferMigrateAccountResponseSchema,
  TransferOriginatorCreateRequestSchema,
  TransferOriginatorCreateResponseSchema,
  TransferQuestionnaireCreateRequestSchema,
  TransferQuestionnaireCreateResponseSchema,
  TransferDiligenceSubmitRequestSchema,
  TransferDiligenceSubmitResponseSchema,
  TransferDiligenceDocumentUploadRequestSchema,
  TransferDiligenceDocumentUploadResponseSchema,
  TransferOriginatorGetRequestSchema,
  TransferOriginatorGetResponseSchema,
  TransferOriginatorListRequestSchema,
  TransferOriginatorListResponseSchema,
  TransferRepaymentListRequestSchema,
  TransferRepaymentListResponseSchema,
  TransferRepaymentReturnListRequestSchema,
  TransferRepaymentReturnListResponseSchema,
  TransferPlatformRequirementSubmitRequestSchema,
  TransferPlatformRequirementSubmitResponseSchema,
  TransferIntentCreateRequestSchema,
  TransferIntentCreateResponseSchema,
  TransferIntentGetRequestSchema,
  TransferIntentGetResponseSchema,
  TransferRefundCreateRequestSchema,
  TransferRefundCreateResponseSchema,
  TransferReturnRecoverRequestSchema,
  TransferReturnRecoverResponseSchema,
  TransferRefundGetRequestSchema,
  TransferRefundGetResponseSchema,
  TransferRefundCancelRequestSchema,
  TransferRefundCancelResponseSchema,
  TransferPlatformOriginatorCreateRequestSchema,
  TransferPlatformOriginatorCreateResponseSchema,
  TransferPlatformPersonCreateRequestSchema,
  TransferPlatformPersonCreateResponseSchema,
} from '../components'

export const transferHandler = new Hono()
  .post(
    '/transfer/get',
    describeRoute({
      summary: 'Retrieve a transfer',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/reading-transfers/#transferget' },
      operationId: 'transferGet',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    transfer: {
                      account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                      funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      ledger_id: '563db5f8-4c95-4e17-8c3e-cb988fb9cf1a',
                      ach_class: 'ppd',
                      amount: '12.34',
                      cancellable: true,
                      created: '2020-08-06T17:27:15Z',
                      description: 'Desc',
                      guarantee_decision: null,
                      guarantee_decision_rationale: null,
                      failure_reason: null,
                      id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      authorization_id: 'c9f90aa1-2949-c799-e2b6-ea05c89bb586',
                      metadata: { key1: 'value1', key2: 'value2' },
                      network: 'ach',
                      origination_account_id: '',
                      originator_client_id: null,
                      refunds: [],
                      status: 'pending',
                      type: 'credit',
                      iso_currency_code: 'USD',
                      standard_return_window: null,
                      unauthorized_return_window: null,
                      expected_settlement_date: '2020-08-04',
                      user: {
                        email_address: 'acharleston@email.com',
                        legal_name: 'Anne Charleston',
                        phone_number: '510-555-0128',
                        address: {
                          street: '123 Main St.',
                          city: 'San Francisco',
                          region: 'CA',
                          postal_code: '94053',
                          country: 'US',
                        },
                      },
                      recurring_transfer_id: null,
                      credit_funds_source: 'sweep',
                      network_trace_id: null,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/transfer/get` endpoint fetches information about the transfer corresponding to the given `transfer_id` or `authorization_id`. One of `transfer_id` or `authorization_id` must be populated but not both.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/get',
    describeRoute({
      summary: 'Retrieve a recurring transfer',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/recurring-transfers/#transferrecurringget' },
      operationId: 'transferRecurringGet',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferRecurringGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    recurring_transfer: {
                      recurring_transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      created: '2022-07-05T12:48:37Z',
                      next_origination_date: '2022-10-28',
                      test_clock_id: null,
                      status: 'active',
                      amount: '12.34',
                      description: 'payment',
                      type: 'debit',
                      ach_class: 'ppd',
                      network: 'ach',
                      origination_account_id: '',
                      account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                      funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      iso_currency_code: 'USD',
                      transfer_ids: [
                        '271ef220-dbf8-caeb-a7dc-a2b3e8a80963',
                        'c8dbaf75-2abb-e2dc-4171-12448e13b848',
                      ],
                      user: {
                        legal_name: 'Anne Charleston',
                        phone_number: '510-555-0128',
                        email_address: 'acharleston@email.com',
                        address: {
                          street: '123 Main St.',
                          city: 'San Francisco',
                          region: 'CA',
                          postal_code: '94053',
                          country: 'US',
                        },
                      },
                      schedule: {
                        start_date: '2022-10-01',
                        end_date: '2023-10-01',
                        interval_unit: 'week',
                        interval_count: 1,
                        interval_execution_day: 5,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/transfer/recurring/get` fetches information about the recurring transfer corresponding to the given `recurring_transfer_id`.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferRecurringGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/authorization/create',
    describeRoute({
      summary: 'Create a transfer authorization',
      tags: ['plaid'],
      externalDocs: {
        url: '/api/products/transfer/initiating-transfers/#transferauthorizationcreate',
      },
      operationId: 'transferAuthorizationCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TransferAuthorizationCreateResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    authorization: {
                      id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      created: '2020-08-06T17:27:15Z',
                      decision: 'approved',
                      decision_rationale: null,
                      guarantee_decision: null,
                      guarantee_decision_rationale: null,
                      payment_risk: null,
                      proposed_transfer: {
                        ach_class: 'ppd',
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                        ledger_id: '563db5f8-4c95-4e17-8c3e-cb988fb9cf1a',
                        type: 'credit',
                        user: {
                          legal_name: 'Anne Charleston',
                          phone_number: '510-555-0128',
                          email_address: 'acharleston@email.com',
                          address: {
                            street: '123 Main St.',
                            city: 'San Francisco',
                            region: 'CA',
                            postal_code: '94053',
                            country: 'US',
                          },
                        },
                        amount: '12.34',
                        requested_amount: '12.34',
                        network: 'ach',
                        iso_currency_code: 'USD',
                        origination_account_id: '',
                        originator_client_id: null,
                        credit_funds_source: 'sweep',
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        "Use the `/transfer/authorization/create` endpoint to authorize a transfer. This endpoint must be called prior to calling `/transfer/create`. The transfer authorization will expire if not used after one hour. (You can contact your account manager to change the default authorization lifetime.)\n\nThere are four possible outcomes to calling this endpoint:\n\n  - If the `authorization.decision` in the response is `declined`, the proposed transfer has failed the risk check and you cannot proceed with the transfer.\n\n  - If the `authorization.decision` is `user_action_required`, additional user input is needed, usually to fix a broken bank connection, before Plaid can properly assess the risk. You need to launch Link in update mode to complete the required user action. When calling `/link/token/create` to get a new Link token, instead of providing `access_token` in the request, you should set [`transfer.authorization_id`](https://plaid.com/docs/api/link/#link-token-create-request-transfer-authorization-id) as the `authorization.id`. After the Link flow is completed, you may re-attempt the authorization.\n\n  - If the `authorization.decision` is `approved`, and the `authorization.decision_rationale.code` is `null`, the transfer has passed the risk check and you can proceed to call `/transfer/create`.\n\n  - If the `authorization.decision` is `approved` and the `authorization.decision_rationale.code` is non-`null`, the risk check could not be run: you may proceed with the transfer, but should perform your own risk evaluation. For more details, see the response schema.\n\nIn Plaid's Sandbox environment the decisions will be returned as follows:\n\n  - To approve a transfer with `null` rationale code, make an authorization request with an `amount` less than the available balance in the account.\n\n  - To approve a transfer with the rationale code `MANUALLY_VERIFIED_ITEM`, create an Item in Link through the [Same-Day Micro-deposits flow](https://plaid.com/docs/auth/coverage/testing/#testing-same-day-micro-deposits).\n\n  - To get an authorization decision of `user_action_required`, [reset the login for an Item](https://plaid.com/docs/sandbox/#item_login_required).\n\n  - To decline a transfer with the rationale code `NSF`, the available balance on the account must be less than the authorization `amount`. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.\n\n  - To decline a transfer with the rationale code `RISK`, the available balance on the account must be exactly $0. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.",
    }),
    validator('json', Schema.toStandardSchemaV1(TransferAuthorizationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/authorization/cancel',
    describeRoute({
      summary: 'Cancel a transfer authorization',
      tags: ['plaid'],
      externalDocs: {
        url: '/api/products/transfer/initiating-transfers/#transferauthorizationcancel',
      },
      operationId: 'transferAuthorizationCancel',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TransferAuthorizationCancelResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZno' } } },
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
        'Use the `/transfer/authorization/cancel` endpoint to cancel a transfer authorization. A transfer authorization is eligible for cancellation if it has not yet been used to create a transfer.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferAuthorizationCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/balance/get',
    describeRoute({
      summary: '(Deprecated) Retrieve a balance held with Plaid',
      deprecated: true,
      tags: ['plaid'],
      externalDocs: { url: '/none/' },
      operationId: 'transferBalanceGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferBalanceGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    balance: { available: '1721.70', type: 'prefunded_rtp_credits' },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        '(Deprecated) Use the `/transfer/ledger/get` endpoint to view a balance held with Plaid.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferBalanceGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/capabilities/get',
    describeRoute({
      summary: 'Get RTP eligibility information of a transfer',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/account-linking/#transfercapabilitiesget' },
      operationId: 'transferCapabilitiesGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferCapabilitiesGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    institution_supported_networks: { rtp: { credit: true }, rfp: { debit: true } },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/transfer/capabilities/get` endpoint to determine the RTP eligibility information of an account to be used with Transfer. This endpoint works on all Transfer-capable Items, including those created by `/transfer/migrate_account`.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferCapabilitiesGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/configuration/get',
    describeRoute({
      summary: 'Get transfer product configuration',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/metrics/#transferconfigurationget' },
      operationId: 'transferConfigurationGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferConfigurationGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    max_single_transfer_amount: '',
                    max_single_transfer_credit_amount: '1000.00',
                    max_single_transfer_debit_amount: '1000.00',
                    max_daily_credit_amount: '50000.00',
                    max_daily_debit_amount: '50000.00',
                    max_monthly_amount: '',
                    max_monthly_credit_amount: '500000.00',
                    max_monthly_debit_amount: '500000.00',
                    iso_currency_code: 'USD',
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/transfer/configuration/get` endpoint to view your transfer product configurations.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferConfigurationGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/ledger/get',
    describeRoute({
      summary: 'Retrieve Plaid Ledger balance',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/ledger/#transferledgerget' },
      operationId: 'transferLedgerGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferLedgerGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    ledger_id: '563db5f8-4c95-4e17-8c3e-cb988fb9cf1a',
                    name: 'Default',
                    is_default: true,
                    balance: { available: '1721.70', pending: '123.45' },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/transfer/ledger/get` endpoint to view a balance on the ledger held with Plaid.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferLedgerGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/ledger/distribute',
    describeRoute({
      summary: 'Move available balance between ledgers',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/ledger/#transferledgerdistribute' },
      operationId: 'transferLedgerDistribute',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferLedgerDistributeResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZno' } } },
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
        "Use the `/transfer/ledger/distribute` endpoint to move available balance between ledgers, if you have multiple. If you're a platform, you can move funds between one of your ledgers and one of your customer's ledgers.",
    }),
    validator('json', Schema.toStandardSchemaV1(TransferLedgerDistributeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/ledger/deposit',
    describeRoute({
      summary: 'Deposit funds into a Plaid Ledger balance',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/ledger/#transferledgerdeposit' },
      operationId: 'transferLedgerDeposit',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferLedgerDepositResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    sweep: {
                      id: '8c2fda9a-aa2f-4735-a00f-f4e0d2d2faee',
                      funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      ledger_id: '563db5f8-4c95-4e17-8c3e-cb988fb9cf1a',
                      created: '2020-08-06T17:27:15Z',
                      amount: '-12.34',
                      iso_currency_code: 'USD',
                      settled: null,
                      status: 'pending',
                      trigger: 'manual',
                      description: 'deposit',
                      network_trace_id: null,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/transfer/ledger/deposit` endpoint to deposit funds into Plaid Ledger.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferLedgerDepositRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/ledger/withdraw',
    describeRoute({
      summary: 'Withdraw funds from a Plaid Ledger balance',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/ledger/#transferledgerwithdraw' },
      operationId: 'transferLedgerWithdraw',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferLedgerWithdrawResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    sweep: {
                      id: '8c2fda9a-aa2f-4735-a00f-f4e0d2d2faee',
                      funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      ledger_id: '563db5f8-4c95-4e17-8c3e-cb988fb9cf1a',
                      created: '2020-08-06T17:27:15Z',
                      amount: '12.34',
                      iso_currency_code: 'USD',
                      settled: null,
                      status: 'pending',
                      trigger: 'manual',
                      description: 'withdraw',
                      network_trace_id: null,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/transfer/ledger/withdraw` endpoint to withdraw funds from a Plaid Ledger balance.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferLedgerWithdrawRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/funding_account/update',
    describeRoute({
      summary: 'Update the funding account associated with the originator',
      tags: ['plaid'],
      externalDocs: {
        url: '/api/products/transfer/platform-payments/#transferoriginatorfunding_accountupdate',
      },
      operationId: 'transferOriginatorFundingAccountUpdate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TransferOriginatorFundingAccountUpdateResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZno' } } },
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
        'Use the `/transfer/originator/funding_account/update` endpoint to update the funding account associated with the originator.',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(TransferOriginatorFundingAccountUpdateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/funding_account/create',
    describeRoute({
      summary: 'Create a new funding account for an originator',
      tags: ['plaid'],
      externalDocs: {
        url: '/api/products/transfer/platform-payments/#transferoriginatorfunding_accountcreate',
      },
      operationId: 'transferOriginatorFundingAccountCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TransferOriginatorFundingAccountCreateResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/transfer/originator/funding_account/create` endpoint to create a new funding account for the originator.',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(TransferOriginatorFundingAccountCreateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/metrics/get',
    describeRoute({
      summary: 'Get transfer product usage metrics',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/metrics/#transfermetricsget' },
      operationId: 'transferMetricsGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferMetricsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    daily_debit_transfer_volume: '1234.56',
                    daily_credit_transfer_volume: '567.89',
                    monthly_transfer_volume: '',
                    monthly_debit_transfer_volume: '10000.00',
                    monthly_credit_transfer_volume: '2345.67',
                    iso_currency_code: 'USD',
                    request_id: 'saKrIBuEB9qJZno',
                    return_rates: {
                      last_60d: {
                        overall_return_rate: '0.1023',
                        administrative_return_rate: '0.0160',
                        unauthorized_return_rate: '0.0028',
                      },
                    },
                    authorization_usage: {
                      daily_credit_utilization: '0.2300',
                      daily_debit_utilization: '0.3401',
                      monthly_credit_utilization: '0.9843',
                      monthly_debit_utilization: '0.3220',
                    },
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
        'Use the `/transfer/metrics/get` endpoint to view your transfer product usage metrics.\n\nIn the Sandbox environment, this endpoint returns static placeholder values rather than metrics computed from your Sandbox transfer activity.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferMetricsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/create',
    describeRoute({
      summary: 'Create a transfer',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/initiating-transfers/#transfercreate' },
      operationId: 'transferCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    transfer: {
                      id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      authorization_id: 'c9f90aa1-2949-c799-e2b6-ea05c89bb586',
                      ach_class: 'ppd',
                      account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                      funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      ledger_id: '563db5f8-4c95-4e17-8c3e-cb988fb9cf1a',
                      type: 'credit',
                      user: {
                        legal_name: 'Anne Charleston',
                        phone_number: '510-555-0128',
                        email_address: 'acharleston@email.com',
                        address: {
                          street: '123 Main St.',
                          city: 'San Francisco',
                          region: 'CA',
                          postal_code: '94053',
                          country: 'US',
                        },
                      },
                      amount: '12.34',
                      description: 'payment',
                      created: '2020-08-06T17:27:15Z',
                      refunds: [],
                      status: 'pending',
                      network: 'ach',
                      cancellable: true,
                      guarantee_decision: null,
                      guarantee_decision_rationale: null,
                      failure_reason: null,
                      metadata: { key1: 'value1', key2: 'value2' },
                      origination_account_id: '',
                      iso_currency_code: 'USD',
                      standard_return_window: null,
                      unauthorized_return_window: null,
                      expected_settlement_date: '2023-08-04',
                      originator_client_id: '569ed2f36b3a3a021713abc1',
                      recurring_transfer_id: null,
                      credit_funds_source: 'sweep',
                      network_trace_id: null,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/transfer/create` endpoint to initiate a new transfer. This endpoint is retryable and idempotent; if a transfer with the provided `authorization_id` has already been created, it will return the transfer details without creating a new transfer. A transfer may still be created if a 500 error is returned; to detect this scenario, use [Transfer events](https://plaid.com/docs/transfer/reconciling-transfers/).',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/create',
    describeRoute({
      summary: 'Create a recurring transfer',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/recurring-transfers/#transferrecurringcreate' },
      operationId: 'transferRecurringCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferRecurringCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    recurring_transfer: {
                      recurring_transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      created: '2022-07-05T12:48:37Z',
                      next_origination_date: '2022-10-28',
                      test_clock_id: 'b33a6eda-5e97-5d64-244a-a9274110151c',
                      status: 'active',
                      amount: '12.34',
                      description: 'payment',
                      type: 'debit',
                      ach_class: 'ppd',
                      network: 'ach',
                      origination_account_id: '',
                      account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                      funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      iso_currency_code: 'USD',
                      transfer_ids: [],
                      user: {
                        legal_name: 'Anne Charleston',
                        phone_number: '510-555-0128',
                        email_address: 'acharleston@email.com',
                        address: {
                          street: '123 Main St.',
                          city: 'San Francisco',
                          region: 'CA',
                          postal_code: '94053',
                          country: 'US',
                        },
                      },
                      schedule: {
                        start_date: '2022-10-01',
                        end_date: '2023-10-01',
                        interval_unit: 'week',
                        interval_count: 1,
                        interval_execution_day: 5,
                      },
                    },
                    decision: 'approved',
                    decision_rationale: null,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/transfer/recurring/create` endpoint to initiate a new recurring transfer. This capability is not currently supported for Transfer UI or Transfer for Platforms (beta) customers.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferRecurringCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/list',
    describeRoute({
      summary: 'List transfers',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/reading-transfers/#transferlist' },
      operationId: 'transferList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    transfers: [
                      {
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                        ledger_id: '563db5f8-4c95-4e17-8c3e-cb988fb9cf1a',
                        ach_class: 'ppd',
                        amount: '12.34',
                        cancellable: true,
                        created: '2019-12-09T17:27:15Z',
                        description: 'Desc',
                        guarantee_decision: null,
                        guarantee_decision_rationale: null,
                        failure_reason: null,
                        id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                        authorization_id: 'c9f90aa1-2949-c799-e2b6-ea05c89bb586',
                        metadata: { key1: 'value1', key2: 'value2' },
                        network: 'ach',
                        origination_account_id: '',
                        originator_client_id: null,
                        refunds: [],
                        status: 'pending',
                        type: 'credit',
                        iso_currency_code: 'USD',
                        standard_return_window: null,
                        unauthorized_return_window: null,
                        expected_settlement_date: '2020-08-04',
                        user: {
                          email_address: 'acharleston@email.com',
                          legal_name: 'Anne Charleston',
                          phone_number: '510-555-0128',
                          address: {
                            street: '123 Main St.',
                            city: 'San Francisco',
                            region: 'CA',
                            postal_code: '94053',
                            country: 'US',
                          },
                        },
                        recurring_transfer_id: null,
                        credit_funds_source: 'sweep',
                        network_trace_id: null,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/transfer/list` endpoint to see a list of all your transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired transfers.\n',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/list',
    describeRoute({
      summary: 'List recurring transfers',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/recurring-transfers/#transferrecurringlist' },
      operationId: 'transferRecurringList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferRecurringListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    recurring_transfers: [
                      {
                        recurring_transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                        created: '2022-07-05T12:48:37Z',
                        next_origination_date: '2022-10-28',
                        test_clock_id: null,
                        status: 'active',
                        amount: '12.34',
                        description: 'payment',
                        type: 'debit',
                        ach_class: 'ppd',
                        network: 'ach',
                        origination_account_id: '',
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                        iso_currency_code: 'USD',
                        transfer_ids: ['4242fc8d-3ec6-fb38-fa0c-a8e37d03cd57'],
                        user: {
                          legal_name: 'Anne Charleston',
                          phone_number: '510-555-0128',
                          email_address: 'acharleston@email.com',
                          address: {
                            street: '123 Main St.',
                            city: 'San Francisco',
                            region: 'CA',
                            postal_code: '94053',
                            country: 'US',
                          },
                        },
                        schedule: {
                          start_date: '2022-10-01',
                          end_date: '2023-10-01',
                          interval_unit: 'week',
                          interval_count: 1,
                          interval_execution_day: 5,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/transfer/recurring/list` endpoint to see a list of all your recurring transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired recurring transfers.\n',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferRecurringListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/cancel',
    describeRoute({
      summary: 'Cancel a transfer',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/initiating-transfers/#transfercancel' },
      operationId: 'transferCancel',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferCancelResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZno' } } },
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
        'Use the `/transfer/cancel` endpoint to cancel a transfer.  A transfer is eligible for cancellation if the `cancellable` property returned by `/transfer/get` is `true`.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/cancel',
    describeRoute({
      summary: 'Cancel a recurring transfer.',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/recurring-transfers/#transferrecurringcancel' },
      operationId: 'transferRecurringCancel',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferRecurringCancelResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZno' } } },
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
        "Use the `/transfer/recurring/cancel` endpoint to cancel a recurring transfer.  A scheduled transfer that hasn't been submitted to the bank will be cancelled.",
    }),
    validator('json', Schema.toStandardSchemaV1(TransferRecurringCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/event/list',
    describeRoute({
      summary: 'List transfer events',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/reading-transfers/#transfereventlist' },
      operationId: 'transferEventList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferEventListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    transfer_events: [
                      {
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                        ledger_id: '563db5f8-4c95-4e17-8c3e-cb988fb9cf1a',
                        transfer_amount: '12.34',
                        transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                        transfer_type: 'credit',
                        event_id: 1,
                        event_type: 'posted',
                        failure_reason: null,
                        origination_account_id: '',
                        originator_client_id: '569ed2f36b3a3a021713abc1',
                        refund_id: null,
                        sweep_amount: null,
                        sweep_id: null,
                        timestamp: '2019-12-09T17:27:15Z',
                      },
                    ],
                    has_more: true,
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
        'Use the `/transfer/event/list` endpoint to get a list of transfer events based on specified filter criteria.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferEventListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/ledger/event/list',
    describeRoute({
      summary: 'List transfer ledger events',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/ledger/#transferledgereventlist' },
      operationId: 'transferLedgerEventList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferLedgerEventListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    ledger_events: [
                      {
                        ledger_event_id: '1234',
                        ledger_id: '563db5f8-4c95-4e17-8c3e-cb988fb9cf1a',
                        amount: '100.00',
                        type: 'deposit',
                        sweep_id: '8c2fda9a-aa2f-4735-a00f-f4e0d2d2faee',
                        description: 'Converted to available',
                        pending_balance: '100.00',
                        available_balance: '100.00',
                        timestamp: '2023-12-01T10:00:00Z',
                      },
                    ],
                    has_more: false,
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
        'Use the `/transfer/ledger/event/list` endpoint to get a list of ledger events for a specific ledger based on specified filter criteria.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferLedgerEventListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/event/sync',
    describeRoute({
      summary: 'Sync transfer events',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/reading-transfers/#transfereventsync' },
      operationId: 'transferEventSync',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferEventSyncResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    transfer_events: [
                      {
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                        ledger_id: '563db5f8-4c95-4e17-8c3e-cb988fb9cf1a',
                        transfer_amount: '12.34',
                        transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                        transfer_type: 'credit',
                        event_id: 1,
                        event_type: 'pending',
                        failure_reason: null,
                        origination_account_id: '',
                        originator_client_id: null,
                        refund_id: null,
                        sweep_amount: null,
                        sweep_id: null,
                        timestamp: '2019-12-09T17:27:15Z',
                      },
                    ],
                    has_more: true,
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
        '`/transfer/event/sync` allows you to request up to the next 500 transfer events that happened after a specific `event_id`. Use the `/transfer/event/sync` endpoint to guarantee you have seen all transfer events.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferEventSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/sweep/get',
    describeRoute({
      summary: 'Retrieve a sweep',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/reading-transfers/#transfersweepget' },
      operationId: 'transferSweepGet',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferSweepGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    sweep: {
                      id: '8c2fda9a-aa2f-4735-a00f-f4e0d2d2faee',
                      funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                      ledger_id: '563db5f8-4c95-4e17-8c3e-cb988fb9cf1a',
                      created: '2020-08-06T17:27:15Z',
                      amount: '12.34',
                      iso_currency_code: 'USD',
                      settled: '2020-08-07',
                      status: 'settled',
                      network_trace_id: '123456789012345',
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/transfer/sweep/get` endpoint fetches a sweep corresponding to the given `sweep_id`.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferSweepGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/sweep/list',
    describeRoute({
      summary: 'List sweeps',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/reading-transfers/#transfersweeplist' },
      operationId: 'transferSweepList',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferSweepListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    sweeps: [
                      {
                        id: 'd5394a4d-0b04-4a02-9f4a-7ca5c0f52f9d',
                        funding_account_id: '8945fedc-e703-463d-86b1-dc0607b55460',
                        ledger_id: '563db5f8-4c95-4e17-8c3e-cb988fb9cf1a',
                        created: '2019-12-09T17:27:15Z',
                        amount: '-12.34',
                        iso_currency_code: 'USD',
                        settled: '2019-12-10',
                        status: 'settled',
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description: 'The `/transfer/sweep/list` endpoint fetches sweeps matching the given filters.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferSweepListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/migrate_account',
    describeRoute({
      summary: 'Migrate account into Transfers',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/account-linking/#transfermigrate_account' },
      operationId: 'transferMigrateAccount',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferMigrateAccountResponseSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'As an alternative to adding Items via Link, you can also use the `/transfer/migrate_account` endpoint to migrate previously-verified account and routing numbers to Plaid Items. This endpoint is also required when adding an Item for use with wire transfers; if you intend to create wire transfers on this account, you must provide `wire_routing_number`. Note that Items created in this way are not compatible with endpoints for other products, such as `/accounts/balance/get`, and can only be used with Transfer endpoints.  If you require access to other endpoints, create the Item through Link instead.  Access to `/transfer/migrate_account` is not enabled by default; to obtain access, contact your Plaid account manager or [support](https://dashboard.plaid.com/support).',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferMigrateAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/intent/create',
    describeRoute({
      summary: 'Create a transfer intent object to invoke the Transfer UI',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/account-linking/#transferintentcreate' },
      operationId: 'transferIntentCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferIntentCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    transfer_intent: {
                      account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                      funding_account_id: '9853defc-e703-463d-86b1-dc0607a45359',
                      ach_class: 'ppd',
                      amount: '12.34',
                      iso_currency_code: 'USD',
                      created: '2020-08-06T17:27:15Z',
                      description: 'Desc',
                      id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      metadata: { key1: 'value1', key2: 'value2' },
                      mode: 'PAYMENT',
                      origination_account_id: '9853defc-e703-463d-86b1-dc0607a45359',
                      status: 'PENDING',
                      user: {
                        address: {
                          street: '100 Market Street',
                          city: 'San Francisco',
                          region: 'CA',
                          postal_code: '94103',
                          country: 'US',
                        },
                        email_address: 'acharleston@email.com',
                        legal_name: 'Anne Charleston',
                        phone_number: '123-456-7890',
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/transfer/intent/create` endpoint to generate a transfer intent object and invoke the Transfer UI.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferIntentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/intent/get',
    describeRoute({
      summary: 'Retrieve more information about a transfer intent',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/account-linking/#transferintentget' },
      operationId: 'transferIntentGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferIntentGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    transfer_intent: {
                      account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                      funding_account_id: '9853defc-e703-463d-86b1-dc0607a45359',
                      ach_class: 'ppd',
                      amount: '12.34',
                      iso_currency_code: 'USD',
                      authorization_decision: 'APPROVED',
                      authorization_decision_rationale: null,
                      created: '2019-12-09T17:27:15Z',
                      description: 'Desc',
                      failure_reason: null,
                      guarantee_decision: null,
                      guarantee_decision_rationale: null,
                      id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      metadata: { key1: 'value1', key2: 'value2' },
                      mode: 'DISBURSEMENT',
                      origination_account_id: '9853defc-e703-463d-86b1-dc0607a45359',
                      status: 'SUCCEEDED',
                      transfer_id: '590ecd12-1dcc-7eae-4ad6-c28d1ec90df2',
                      user: {
                        address: {
                          street: '123 Main St.',
                          city: 'San Francisco',
                          region: 'California',
                          postal_code: '94053',
                          country: 'US',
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
        'Use the `/transfer/intent/get` endpoint to retrieve more information about a transfer intent.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferIntentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/repayment/list',
    describeRoute({
      summary: 'Lists historical repayments',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/#transferrepaymentlist' },
      operationId: 'transferRepaymentList',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferRepaymentListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    repayments: [
                      {
                        repayment_id: 'd4bfce70-2470-4298-ae87-5e9b3e18bfaf',
                        created: '2019-12-09T12:34:56Z',
                        amount: '12.34',
                        iso_currency_code: 'USD',
                      },
                    ],
                    request_id: 'h0dvmW8g4r2Z0KX',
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
        'The `/transfer/repayment/list` endpoint fetches repayments matching the given filters. Repayments are returned in reverse-chronological order (most recent first) starting at the given `start_date`.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferRepaymentListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/repayment/return/list',
    describeRoute({
      summary: 'List the returns included in a repayment',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/#transferrepaymentreturnlist' },
      operationId: 'transferRepaymentReturnList',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TransferRepaymentReturnListResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    repayment_returns: [
                      {
                        transfer_id: 'd4bfce70-2470-4298-ae87-5e9b3e18bfaf',
                        event_id: 5,
                        amount: '12.34',
                        iso_currency_code: 'USD',
                      },
                    ],
                    request_id: 'Ay70UHyBmbY0wUf',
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
        'The `/transfer/repayment/return/list` endpoint retrieves the set of returns that were batched together into the specified repayment. The sum of amounts of returns retrieved by this request equals the amount of the repayment.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferRepaymentReturnListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/platform/requirement/submit',
    describeRoute({
      summary: 'Submit additional onboarding information on behalf of an originator',
      tags: ['plaid'],
      externalDocs: {
        url: '/api/products/transfer/platform-payments/#transferplatformrequirementsubmit',
      },
      operationId: 'transferPlatformRequirementSubmit',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TransferPlatformRequirementSubmitResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZno' } } },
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
        'Use the `/transfer/platform/requirement/submit` endpoint to submit additional onboarding information that is needed by Plaid to approve or decline the originator. See [Requirement type schema documentation](https://docs.google.com/document/d/1NEQkTD0sVK50iAQi6xHigrexDUxZ4QxXqSEfV_FFTiU/) for a list of requirement types and possible values.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferPlatformRequirementSubmitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/create',
    describeRoute({
      summary: 'Create a new originator',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/platform-payments/#transferoriginatorcreate' },
      operationId: 'transferOriginatorCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferOriginatorCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    originator_client_id: '6a65dh3d1h0d1027121ak184',
                    company_name: 'Marketplace of Shannon',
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/transfer/originator/create` endpoint to create a new originator and return an `originator_client_id`.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferOriginatorCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/questionnaire/create',
    describeRoute({
      summary: 'Generate a Plaid-hosted onboarding UI URL.',
      tags: ['plaid'],
      externalDocs: {
        url: '/api/products/transfer/platform-payments/#transferquestionnairecreate',
      },
      operationId: 'transferQuestionnaireCreate',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TransferQuestionnaireCreateResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    onboarding_url: 'https://plaid.com/originator/hIFGXx1zM5pFerygu7lw',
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        "The `/transfer/questionnaire/create` endpoint generates a Plaid-hosted onboarding UI URL. Redirect the originator to this URL to provide their due diligence information and agree to Plaid's terms for ACH money movement.",
    }),
    validator('json', Schema.toStandardSchemaV1(TransferQuestionnaireCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/diligence/submit',
    describeRoute({
      summary: 'Submit transfer diligence on behalf of the originator',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/platform-payments/#transferdiligencesubmit' },
      operationId: 'transferDiligenceSubmit',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferDiligenceSubmitResponseSchema)),
              examples: { 'example-1': { value: { request_id: '4zlKapIkTm8p5KM' } } },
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
        'Use the `/transfer/diligence/submit` endpoint to submit transfer diligence on behalf of the originator (i.e., the end customer).',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferDiligenceSubmitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/diligence/document/upload',
    describeRoute({
      summary: 'Upload transfer diligence document on behalf of the originator',
      tags: ['plaid'],
      externalDocs: {
        url: '/api/products/transfer/platform-payments/#transferdiligencedocumentupload',
      },
      operationId: 'transferDiligenceDocumentUpload',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TransferDiligenceDocumentUploadResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: '4zlKapIkTm8p5KM' } } },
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
        "Third-party sender customers can use the `/transfer/diligence/document/upload` endpoint to upload a document on behalf of their end customer (i.e. originator) to Plaid. You'll need to send a request of type `multipart/form-data`.\nYou must provide the `client_id` in the `PLAID-CLIENT-ID` header and `secret` in the `PLAID-SECRET` header.",
    }),
    validator('json', Schema.toStandardSchemaV1(TransferDiligenceDocumentUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/get',
    describeRoute({
      summary: "Get status of an originator's onboarding",
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/platform-payments/#transferoriginatorget' },
      operationId: 'transferOriginatorGet',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferOriginatorGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    originator: {
                      client_id: '6a65dh3d1h0d1027121ak184',
                      transfer_diligence_status: 'approved',
                      company_name: 'Plaid',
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        "The `/transfer/originator/get` endpoint gets status updates for an originator's onboarding process. This information is also available via the Transfer page on the Plaid dashboard.",
    }),
    validator('json', Schema.toStandardSchemaV1(TransferOriginatorGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/list',
    describeRoute({
      summary: "Get status of all originators' onboarding",
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/platform-payments/#transferoriginatorlist' },
      operationId: 'transferOriginatorList',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferOriginatorListResponseSchema)),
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
        "The `/transfer/originator/list` endpoint gets status updates for all of your originators' onboarding. This information is also available via the Plaid dashboard.",
    }),
    validator('json', Schema.toStandardSchemaV1(TransferOriginatorListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/create',
    describeRoute({
      summary: 'Create a refund',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/refunds/#transferrefundcreate' },
      operationId: 'transferRefundCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferRefundCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    refund: {
                      id: '667af684-9ee1-4f5f-862a-633ec4c545cc',
                      transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      amount: '12.34',
                      status: 'pending',
                      created: '2020-08-06T17:27:15Z',
                      failure_reason: null,
                      network_trace_id: null,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        "Use the `/transfer/refund/create` endpoint to create a refund for a transfer. A transfer can be refunded if the transfer was initiated in the past 180 days.\n\nRefunds come out of the available balance of the ledger used for the original debit transfer. If there are not enough funds in the available balance to cover the refund amount, the refund will be rejected. Plaid does not impose a hold time before a refund can be created; you do not need to wait for the original transfer to settle.\n\nA refund can still be issued even if the Item's `access_token` is no longer valid (e.g. if the user revoked OAuth consent or the Item was deleted via `/item/remove`), as long as the account and routing number pair used to make the original transaction is still valid. A refund cannot be issued if the Item has an [invalidated TAN](https://plaid.com/docs/auth/#tokenized-account-numbers), which can occur at Chase or PNC.",
    }),
    validator('json', Schema.toStandardSchemaV1(TransferRefundCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/return/recover',
    describeRoute({
      summary: 'Report a return recovery',
      tags: ['plaid'],
      externalDocs: { url: 'none' },
      operationId: 'transferReturnRecover',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferReturnRecoverResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZno' } } },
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
        'Use the `/transfer/return/recover` endpoint to notify Plaid that you have recovered some or all of the loss on a returned guaranteed transfer.\n\nRecovery can be reported in full or in parts; the sum of recovered amounts across calls cannot exceed the guaranteed amount of the original transfer.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferReturnRecoverRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/get',
    describeRoute({
      summary: 'Retrieve a refund',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/refunds/#transferrefundget' },
      operationId: 'transferRefundGet',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferRefundGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    refund: {
                      id: '667af684-9ee1-4f5f-862a-633ec4c545cc',
                      transfer_id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      amount: '12.34',
                      status: 'pending',
                      created: '2020-08-06T17:27:15Z',
                      failure_reason: null,
                      network_trace_id: null,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/transfer/refund/get` endpoint fetches information about the refund corresponding to the given `refund_id`.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferRefundGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/cancel',
    describeRoute({
      summary: 'Cancel a refund',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/transfer/refunds/#transferrefundcancel' },
      operationId: 'transferRefundCancel',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferRefundCancelResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZno' } } },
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
        'Use the `/transfer/refund/cancel` endpoint to cancel a refund.  A refund is eligible for cancellation if it has not yet been submitted to the payment network.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferRefundCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/platform/originator/create',
    describeRoute({
      summary: 'Create an originator for Transfer for Platforms customers',
      tags: ['plaid'],
      externalDocs: {
        url: '/api/products/transfer/platform-payments/#transferplatformoriginatorcreate',
      },
      operationId: 'transferPlatformOriginatorCreate',
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TransferPlatformOriginatorCreateResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZno' } } },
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
        "Use the `/transfer/platform/originator/create` endpoint to submit information about the originator you are onboarding, including the originator's agreement to the required legal terms.",
    }),
    validator('json', Schema.toStandardSchemaV1(TransferPlatformOriginatorCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/platform/person/create',
    describeRoute({
      summary: 'Create a person associated with an originator',
      tags: ['plaid'],
      externalDocs: {
        url: '/api/products/transfer/platform-payments/#transferplatformpersoncreate',
      },
      operationId: 'transferPlatformPersonCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TransferPlatformPersonCreateResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    person_id: '4aa32e78-0cb3-4c13-b45e-7f9f2fc709d1',
                    request_id: 'qpCtcJz6g3fhMdJ',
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
        'Use the `/transfer/platform/person/create` endpoint to create a person associated with an originator (e.g. beneficial owner or control person) and optionally submit personal identification information for them.',
    }),
    validator('json', Schema.toStandardSchemaV1(TransferPlatformPersonCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
