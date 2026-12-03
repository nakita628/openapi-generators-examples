import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AccessTokenNullableSchema,
  AmountSchema,
  CashAdvanceDecisionOutcomeSchema,
  CashAdvanceFeedbackTypeSchema,
  CashAdvanceInfoSchema,
  CashAdvanceRepaymentSchema,
  CashAdvanceRepaymentStatusSchema,
  CashAdvanceTypeSchema,
  FraudAttributesSchema,
  LatestScoredEventSchema,
  ProtectAppVisitEventSchema,
  ProtectBankAccountSchema,
  ProtectCashAdvanceDecisionCreateRequestSchema,
  ProtectCashAdvanceDecisionCreateResponseSchema,
  ProtectCashAdvanceFeedbackUploadRequestSchema,
  ProtectCashAdvanceFeedbackUploadResponseSchema,
  ProtectCashAdvanceRepaymentCreateRequestSchema,
  ProtectCashAdvanceRepaymentCreateResponseSchema,
  ProtectComputeRequestSchema,
  ProtectComputeResponseSchema,
  ProtectComputeSubscoresSchema,
  ProtectDeviceModelInputsSchema,
  ProtectEventSchema,
  ProtectEventGetRequestSchema,
  ProtectEventGetResponseSchema,
  ProtectEventSendRequestSchema,
  ProtectEventSendResponseSchema,
  ProtectIncidentAmountSchema,
  ProtectIncidentEventSchema,
  ProtectIncidentEventResponseSchema,
  ProtectLinkModelInputsSchema,
  ProtectModelInputsSchema,
  ProtectReportSchema,
  ProtectReportConfidenceSchema,
  ProtectReportCreateRequestSchema,
  ProtectReportCreateResponseSchema,
  ProtectReportSourceSchema,
  ProtectReportTypeSchema,
  ProtectUserSchema,
  ProtectUserInsightsGetRequestSchema,
  ProtectUserInsightsGetResponseSchema,
  ProtectUserSignInEventSchema,
  ProtectUserSignUpEventSchema,
  RequestIDSchema,
  TrustIndexSchema,
  TrustIndexSubscoreSchema,
  TrustIndexSubscoresSchema,
} from '../../components/schemas'
import { ProtectModel } from './model'

export const protect = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AccessTokenNullable: AccessTokenNullableSchema,
    Amount: AmountSchema,
    CashAdvanceDecisionOutcome: CashAdvanceDecisionOutcomeSchema,
    CashAdvanceFeedbackType: CashAdvanceFeedbackTypeSchema,
    CashAdvanceInfo: CashAdvanceInfoSchema,
    CashAdvanceRepayment: CashAdvanceRepaymentSchema,
    CashAdvanceRepaymentStatus: CashAdvanceRepaymentStatusSchema,
    CashAdvanceType: CashAdvanceTypeSchema,
    FraudAttributes: FraudAttributesSchema,
    LatestScoredEvent: LatestScoredEventSchema,
    ProtectAppVisitEvent: ProtectAppVisitEventSchema,
    ProtectBankAccount: ProtectBankAccountSchema,
    ProtectCashAdvanceDecisionCreateRequest: ProtectCashAdvanceDecisionCreateRequestSchema,
    ProtectCashAdvanceDecisionCreateResponse: ProtectCashAdvanceDecisionCreateResponseSchema,
    ProtectCashAdvanceFeedbackUploadRequest: ProtectCashAdvanceFeedbackUploadRequestSchema,
    ProtectCashAdvanceFeedbackUploadResponse: ProtectCashAdvanceFeedbackUploadResponseSchema,
    ProtectCashAdvanceRepaymentCreateRequest: ProtectCashAdvanceRepaymentCreateRequestSchema,
    ProtectCashAdvanceRepaymentCreateResponse: ProtectCashAdvanceRepaymentCreateResponseSchema,
    ProtectComputeRequest: ProtectComputeRequestSchema,
    ProtectComputeResponse: ProtectComputeResponseSchema,
    ProtectComputeSubscores: ProtectComputeSubscoresSchema,
    ProtectDeviceModelInputs: ProtectDeviceModelInputsSchema,
    ProtectEvent: ProtectEventSchema,
    ProtectEventGetRequest: ProtectEventGetRequestSchema,
    ProtectEventGetResponse: ProtectEventGetResponseSchema,
    ProtectEventSendRequest: ProtectEventSendRequestSchema,
    ProtectEventSendResponse: ProtectEventSendResponseSchema,
    ProtectIncidentAmount: ProtectIncidentAmountSchema,
    ProtectIncidentEvent: ProtectIncidentEventSchema,
    ProtectIncidentEventResponse: ProtectIncidentEventResponseSchema,
    ProtectLinkModelInputs: ProtectLinkModelInputsSchema,
    ProtectModelInputs: ProtectModelInputsSchema,
    ProtectReport: ProtectReportSchema,
    ProtectReportConfidence: ProtectReportConfidenceSchema,
    ProtectReportCreateRequest: ProtectReportCreateRequestSchema,
    ProtectReportCreateResponse: ProtectReportCreateResponseSchema,
    ProtectReportSource: ProtectReportSourceSchema,
    ProtectReportType: ProtectReportTypeSchema,
    ProtectUser: ProtectUserSchema,
    ProtectUserInsightsGetRequest: ProtectUserInsightsGetRequestSchema,
    ProtectUserInsightsGetResponse: ProtectUserInsightsGetResponseSchema,
    ProtectUserSignInEvent: ProtectUserSignInEventSchema,
    ProtectUserSignUpEvent: ProtectUserSignUpEventSchema,
    RequestID: RequestIDSchema,
    TrustIndex: TrustIndexSchema,
    TrustIndexSubscore: TrustIndexSubscoreSchema,
    TrustIndexSubscores: TrustIndexSubscoresSchema,
  })
  .post('/protect/user/insights/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProtectUserInsightsGetRequest',
    response: { 200: 'ProtectUserInsightsGetResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Get Protect user insights',
      description:
        'Use this endpoint to get basic information about a user as it relates to their fraud profile with Protect.',
      operationId: 'protectUserInsightsGet',
    },
  })
  .post('/protect/report/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProtectReportCreateRequest',
    response: { 200: 'ProtectReportCreateResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Create a Protect report',
      description:
        'Use this endpoint to create a Protect report to document fraud incidents, investigation outcomes, or other risk events. This endpoint allows you to report various types of incidents including account takeovers, identity fraud, unauthorized transactions, and other security events. The reported data helps improve fraud detection models and provides valuable feedback to enhance the overall security of the Plaid network.\n\nReports can be created for confirmed incidents that have been fully investigated, or for suspected incidents that require further review. You can associate reports with specific users, sessions, or transactions to provide comprehensive context about the incident. Each report must include `user_id`, `client_user_id`, or an `incident_event` with at least one supported identifier: `link_session_id`, `idv_session_id`, `protect_event_id`, `signal_client_transaction_id`, or `access_token`. Context fields such as `internal_reference`, `time`, `amount`, and `bank_account` do not satisfy this identifier requirement.',
      operationId: 'protectReportCreate',
    },
  })
  .post('/protect/cash_advance/decision/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProtectCashAdvanceDecisionCreateRequest',
    response: { 200: 'ProtectCashAdvanceDecisionCreateResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Record a cash advance decision',
      description:
        "Use this endpoint to record a cash-advance decision as feedback. A decision is a determination of whether to approve a user's requested advance and on what terms.",
      operationId: 'protectCashAdvanceDecisionCreate',
    },
  })
  .post('/protect/cash_advance/repayment/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProtectCashAdvanceRepaymentCreateRequest',
    response: { 200: 'ProtectCashAdvanceRepaymentCreateResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Record a cash advance repayment',
      description:
        'Use this endpoint to record a cash-advance repayment as feedback. A repayment is a record paying back all or some of a previously-taken cash-advance.',
      operationId: 'protectCashAdvanceRepaymentCreate',
    },
  })
  .post('/protect/cash_advance/feedback/upload', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProtectCashAdvanceFeedbackUploadRequest',
    response: { 200: 'ProtectCashAdvanceFeedbackUploadResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Upload a file of cash advance feedback',
      description:
        'Upload a CSV file of cash advance decision or repayment feedback. Each row is equivalent to one call to `/protect/cash_advance/decision/create` or `/protect/cash_advance/repayment/create`. Send the request as `multipart/form-data` with `client_id` and `secret` in the `PLAID-CLIENT-ID` and `PLAID-SECRET` headers. The file is accepted for asynchronous processing; the response contains a `request_id` and an `upload_id` that identifies the upload.',
      operationId: 'protectCashAdvanceFeedbackUpload',
    },
  })
  .post('/protect/compute', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProtectComputeRequest',
    response: { 200: 'ProtectComputeResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Compute Protect Trust Index scores and subscores',
      description:
        'Compute a Protect Trust Index score for a user. The model selected determines what is scored and what additional fields the response contains. For example, `ti-link-session-3-<client>` scores a completed Link session for fraud risk; `cash-advance-ongoing-<client>-1.0` scores repayment risk for a cash advance, additionally populating per-amount-bucket subscores. Cash-advance models require that the user have a Plaid Item with Transactions enabled, or an Assets Report, before scoring.\n\nThe endpoint returns HTTP 400 with `error_type` = `INVALID_REQUEST` and `error_code` = `FAILED_PRECONDITION` when a required precondition is not met: for link-session models, when the Link session has not completed; for cash-advance models, when the user has not successfully linked any Item. For device-session models, the endpoint may return retryable `error_code` = `SESSION_NOT_READY` until the Protect SDK has delivered device data for the session.',
      operationId: 'protectCompute',
    },
  })
  .post('/protect/event/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProtectEventSendRequest',
    response: { 200: 'ProtectEventSendResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Send a new event to enrich user data',
      description:
        'Send a new event to enrich user data and optionally get a Trust Index score for the event.',
      operationId: 'protectEventSend',
    },
  })
  .post('/protect/event/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProtectEventGetRequest',
    response: { 200: 'ProtectEventGetResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Get information about a user event',
      description:
        'Get information about a user event including Trust Index score and fraud attributes.',
      operationId: 'protectEventGet',
    },
  })
