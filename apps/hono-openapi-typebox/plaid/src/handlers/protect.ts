import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProtectComputeRequestSchema,
  ProtectComputeResponseSchema,
  ProtectReportCreateRequestSchema,
  ProtectReportCreateResponseSchema,
  ProtectCashAdvanceDecisionCreateRequestSchema,
  ProtectCashAdvanceDecisionCreateResponseSchema,
  ProtectCashAdvanceRepaymentCreateRequestSchema,
  ProtectCashAdvanceRepaymentCreateResponseSchema,
  ProtectUserInsightsGetRequestSchema,
  ProtectUserInsightsGetResponseSchema,
  ProtectEventSendRequestSchema,
  ProtectEventSendResponseSchema,
  ProtectEventGetRequestSchema,
  ProtectEventGetResponseSchema,
  ProtectCashAdvanceFeedbackUploadRequestSchema,
  ProtectCashAdvanceFeedbackUploadResponseSchema,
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

export const protectHandler = new Hono()
  .post(
    '/protect/user/insights/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get Protect user insights',
      externalDocs: { url: '/api/products/protect/#protectuserinsightsget' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProtectUserInsightsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    user_id: 'plaid-user-6009db6e',
                    latest_scored_event: {
                      event_id: 'ptevt_cYNnF8xYE1v1om',
                      timestamp: '2020-07-24T03:26:02Z',
                      event_type: 'PROTECT_COMPUTE',
                      trust_index: {
                        score: 86,
                        model: 'trust_index.2.0.0',
                        subscores: {
                          device_and_connection: { score: 87 },
                          bank_account_insights: { score: 85 },
                        },
                      },
                      fraud_attributes: {
                        'link_session.linked_bank_accounts.user_pi_matches_owners': true,
                        'link_session.linked_bank_accounts.connected_apps.days_since_first_connection': 582,
                        'session.challenged_with_mfa': false,
                        'user.bank_accounts.num_of_frozen_or_restricted_accounts': 0,
                        'user.linked_bank_accounts.num_family_names': 1,
                        'user.linked_bank_accounts.num_of_connected_banks': 1,
                        'user.link_sessions.days_since_first_link_session': 150,
                        'user.pi.email.history_yrs': 7.03,
                        'user.pi.email.num_social_networks_linked': 12,
                        'user.pi.ssn.user_likely_has_better_ssn': false,
                      },
                    },
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'protectUserInsightsGet',
      description:
        'Use this endpoint to get basic information about a user as it relates to their fraud profile with Protect.',
    }),
    validator('json', toStandardSchemaV1(ProtectUserInsightsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/report/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create a Protect report',
      externalDocs: { url: '/api/products/protect/#protectreportcreate' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProtectReportCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: { report_id: 'ptrpt_42cF1MNo42r9Xj', request_id: 'saKrIBuEB9qJZng' },
                },
              },
            },
          },
        },
      },
      operationId: 'protectReportCreate',
      description:
        'Use this endpoint to create a Protect report to document fraud incidents, investigation outcomes, or other risk events. This endpoint allows you to report various types of incidents including account takeovers, identity fraud, unauthorized transactions, and other security events. The reported data helps improve fraud detection models and provides valuable feedback to enhance the overall security of the Plaid network.\n\nReports can be created for confirmed incidents that have been fully investigated, or for suspected incidents that require further review. You can associate reports with specific users, sessions, or transactions to provide comprehensive context about the incident. Each report must include `user_id`, `client_user_id`, or an `incident_event` with at least one supported identifier: `link_session_id`, `idv_session_id`, `protect_event_id`, `signal_client_transaction_id`, or `access_token`. Context fields such as `internal_reference`, `time`, `amount`, and `bank_account` do not satisfy this identifier requirement.',
    }),
    validator('json', toStandardSchemaV1(ProtectReportCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/cash_advance/decision/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Record a cash advance decision',
      externalDocs: { url: '/api/products/protect/#protectcashadvancedecisioncreate' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProtectCashAdvanceDecisionCreateResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZng' } } },
            },
          },
        },
      },
      operationId: 'protectCashAdvanceDecisionCreate',
      description:
        "Use this endpoint to record a cash-advance decision as feedback. A decision is a determination of whether to approve a user's requested advance and on what terms.",
    }),
    validator('json', toStandardSchemaV1(ProtectCashAdvanceDecisionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/cash_advance/repayment/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Record a cash advance repayment',
      externalDocs: { url: '/api/products/protect/#protectcashadvancerepaymentcreate' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProtectCashAdvanceRepaymentCreateResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'saKrIBuEB9qJZng' } } },
            },
          },
        },
      },
      operationId: 'protectCashAdvanceRepaymentCreate',
      description:
        'Use this endpoint to record a cash-advance repayment as feedback. A repayment is a record paying back all or some of a previously-taken cash-advance.',
    }),
    validator('json', toStandardSchemaV1(ProtectCashAdvanceRepaymentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/cash_advance/feedback/upload',
    describeRoute({
      tags: ['plaid'],
      summary: 'Upload a file of cash advance feedback',
      externalDocs: { url: '/api/products/protect/#protectcashadvancefeedbackupload' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProtectCashAdvanceFeedbackUploadResponseSchema)),
              examples: {
                'example-1': {
                  value: { request_id: 'saKrIBuEB9qJZng', upload_id: 'caifb_7Kx9mQ2vXpLw9R' },
                },
              },
            },
          },
        },
      },
      operationId: 'protectCashAdvanceFeedbackUpload',
      description:
        'Upload a CSV file of cash advance decision or repayment feedback. Each row is equivalent to one call to `/protect/cash_advance/decision/create` or `/protect/cash_advance/repayment/create`. Send the request as `multipart/form-data` with `client_id` and `secret` in the `PLAID-CLIENT-ID` and `PLAID-SECRET` headers. The file is accepted for asynchronous processing; the response contains a `request_id` and an `upload_id` that identifies the upload.',
    }),
    validator('json', toStandardSchemaV1(ProtectCashAdvanceFeedbackUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/compute',
    describeRoute({
      tags: ['plaid'],
      summary: 'Compute Protect Trust Index scores and subscores',
      externalDocs: { url: '/api/products/protect/#protectcompute' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProtectComputeResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    score: 86,
                    model: 'ti-link-session-3.0-<client>',
                    attributes: {
                      'link_session.linked_bank_accounts.user_pi_matches_owners': true,
                      'link_session.linked_bank_accounts.connected_apps.days_since_first_connection': 582,
                      'session.challenged_with_mfa': false,
                      'user.bank_accounts.num_of_frozen_or_restricted_accounts': 0,
                      'user.linked_bank_accounts.num_family_names': 1,
                      'user.linked_bank_accounts.num_of_connected_banks': 1,
                      'user.link_sessions.days_since_first_link_session': 150,
                      'user.pi.email.history_yrs': 7.03,
                      'user.pi.email.num_social_networks_linked': 12,
                      'user.pi.ssn.user_likely_has_better_ssn': false,
                    },
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'protectCompute',
      description:
        'Compute a Protect Trust Index score for a user. The model selected determines what is scored and what additional fields the response contains. For example, `ti-link-session-3-<client>` scores a completed Link session for fraud risk; `cash-advance-ongoing-<client>-1.0` scores repayment risk for a cash advance, additionally populating per-amount-bucket subscores. Cash-advance models require that the user have a Plaid Item with Transactions enabled, or an Assets Report, before scoring.\n\nThe endpoint returns HTTP 400 with `error_type` = `INVALID_REQUEST` and `error_code` = `FAILED_PRECONDITION` when a required precondition is not met: for link-session models, when the Link session has not completed; for cash-advance models, when the user has not successfully linked any Item. For device-session models, the endpoint may return retryable `error_code` = `SESSION_NOT_READY` until the Protect SDK has delivered device data for the session.',
    }),
    validator('json', toStandardSchemaV1(ProtectComputeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/event/send',
    describeRoute({
      tags: ['plaid'],
      summary: 'Send a new event to enrich user data',
      deprecated: true,
      externalDocs: { url: 'none' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProtectEventSendResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    event_id: 'ptevt_cYNnF8xYE1v1om',
                    trust_index: {
                      score: 86,
                      model: 'trust_index.2.0.0',
                      subscores: {
                        device_and_connection: { score: 87 },
                        bank_account_insights: { score: 85 },
                      },
                    },
                    fraud_attributes: {
                      'link_session.linked_bank_accounts.user_pi_matches_owners': true,
                      'link_session.linked_bank_accounts.connected_apps.days_since_first_connection': 582,
                      'session.challenged_with_mfa': false,
                      'user.bank_accounts.num_of_frozen_or_restricted_accounts': 0,
                      'user.linked_bank_accounts.num_family_names': 1,
                      'user.linked_bank_accounts.num_of_connected_banks': 1,
                      'user.link_sessions.days_since_first_link_session': 150,
                      'user.pi.email.history_yrs': 7.03,
                      'user.pi.email.num_social_networks_linked': 12,
                      'user.pi.ssn.user_likely_has_better_ssn': false,
                    },
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'protectEventSend',
      description:
        'Send a new event to enrich user data and optionally get a Trust Index score for the event.',
    }),
    validator('json', toStandardSchemaV1(ProtectEventSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/event/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get information about a user event',
      deprecated: true,
      externalDocs: { url: 'none' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProtectEventGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    event_id: 'ptevt_cYNnF8xYE1v1om',
                    timestamp: '2020-07-24T03:26:02Z',
                    event_type: 'PROTECT_COMPUTE',
                    trust_index: {
                      score: 86,
                      model: 'trust_index.2.0.0',
                      subscores: {
                        device_and_connection: { score: 87 },
                        bank_account_insights: { score: 85 },
                      },
                    },
                    fraud_attributes: {
                      'link_session.linked_bank_accounts.user_pi_matches_owners': true,
                      'link_session.linked_bank_accounts.connected_apps.days_since_first_connection': 582,
                      'session.challenged_with_mfa': false,
                      'user.bank_accounts.num_of_frozen_or_restricted_accounts': 0,
                      'user.linked_bank_accounts.num_family_names': 1,
                      'user.linked_bank_accounts.num_of_connected_banks': 1,
                      'user.link_sessions.days_since_first_link_session': 150,
                      'user.pi.email.history_yrs': 7.03,
                      'user.pi.email.num_social_networks_linked': 12,
                      'user.pi.ssn.user_likely_has_better_ssn': false,
                    },
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'protectEventGet',
      description:
        'Get information about a user event including Trust Index score and fraud attributes.',
    }),
    validator('json', toStandardSchemaV1(ProtectEventGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
