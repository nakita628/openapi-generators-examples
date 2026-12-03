import { Elysia } from 'elysia'
import {
  ACHClassSchema,
  APIClientIDSchema,
  APISecretSchema,
  DetailedOriginatorSchema,
  InstitutionSupportedNetworksSchema,
  OriginatorSchema,
  PaymentProfileTokenSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RecurringTransferSchema,
  RecurringTransferIDSchema,
  RecurringTransferNullableSchema,
  RequestIDSchema,
  TransferSchema,
  TransferAccessTokenSchema,
  TransferAccountIDSchema,
  TransferAmountSchema,
  TransferAuthorizationSchema,
  TransferAuthorizationCreateRequestSchema,
  TransferAuthorizationCreateResponseSchema,
  TransferAuthorizationDecisionSchema,
  TransferAuthorizationDecisionRationaleSchema,
  TransferAuthorizationDecisionRationaleCodeSchema,
  TransferAuthorizationDeviceSchema,
  TransferAuthorizationGuaranteeDecisionSchema,
  TransferAuthorizationGuaranteeDecisionRationaleSchema,
  TransferAuthorizationGuaranteeDecisionRationaleCodeSchema,
  TransferAuthorizationIDSchema,
  TransferAuthorizationIdempotencyKeySchema,
  TransferAuthorizationProposedTransferSchema,
  TransferAuthorizationUserInRequestSchema,
  TransferCancelRequestSchema,
  TransferCancelResponseSchema,
  TransferCapabilitiesGetRTPSchema,
  TransferCapabilitiesGetRequestSchema,
  TransferCapabilitiesGetResponseSchema,
  TransferCreateIdempotencyKeySchema,
  TransferCreateRequestSchema,
  TransferCreateResponseSchema,
  TransferDeviceSchema,
  TransferDiligenceStatusSchema,
  TransferEventSchema,
  TransferEventListRequestSchema,
  TransferEventListResponseSchema,
  TransferEventListTransferTypeSchema,
  TransferEventSyncRequestSchema,
  TransferEventSyncResponseSchema,
  TransferEventTypeSchema,
  TransferFailureSchema,
  TransferFundingAccountIDRequestSchema,
  TransferFundingAccountIDResponseSchema,
  TransferGetRequestSchema,
  TransferGetResponseSchema,
  TransferIDSchema,
  TransferIDForRefundSchema,
  TransferIntentAuthorizationDecisionSchema,
  TransferIntentCreateSchema,
  TransferIntentCreateModeSchema,
  TransferIntentCreateNetworkSchema,
  TransferIntentCreateRequestSchema,
  TransferIntentCreateResponseSchema,
  TransferIntentGetSchema,
  TransferIntentGetFailureReasonSchema,
  TransferIntentGetRequestSchema,
  TransferIntentGetResponseSchema,
  TransferIntentStatusSchema,
  TransferListRequestSchema,
  TransferListResponseSchema,
  TransferMetadataSchema,
  TransferMigrateAccountRequestSchema,
  TransferMigrateAccountResponseSchema,
  TransferNetworkSchema,
  TransferOriginatorCreateRequestSchema,
  TransferOriginatorCreateResponseSchema,
  TransferOriginatorGetRequestSchema,
  TransferOriginatorGetResponseSchema,
  TransferOriginatorListRequestSchema,
  TransferOriginatorListResponseSchema,
  TransferPaymentProfileTokenSchema,
  TransferQuestionnaireCreateRequestSchema,
  TransferQuestionnaireCreateResponseSchema,
  TransferRecurringCancelRequestSchema,
  TransferRecurringCancelResponseSchema,
  TransferRecurringCreateRequestSchema,
  TransferRecurringCreateResponseSchema,
  TransferRecurringGetRequestSchema,
  TransferRecurringGetResponseSchema,
  TransferRecurringIdempotencyKeySchema,
  TransferRecurringListRequestSchema,
  TransferRecurringListResponseSchema,
  TransferRecurringScheduleSchema,
  TransferRecurringStatusSchema,
  TransferRefundSchema,
  TransferRefundAmountSchema,
  TransferRefundCancelRequestSchema,
  TransferRefundCancelResponseSchema,
  TransferRefundCreateRequestSchema,
  TransferRefundCreateResponseSchema,
  TransferRefundGetRequestSchema,
  TransferRefundGetResponseSchema,
  TransferRefundIDSchema,
  TransferRefundIdempotencyKeySchema,
  TransferRefundStatusSchema,
  TransferRepaymentSchema,
  TransferRepaymentListRequestSchema,
  TransferRepaymentListResponseSchema,
  TransferRepaymentReturnSchema,
  TransferRepaymentReturnListRequestSchema,
  TransferRepaymentReturnListResponseSchema,
  TransferScheduleIntervalCountSchema,
  TransferScheduleIntervalUnitSchema,
  TransferStatusSchema,
  TransferSweepSchema,
  TransferSweepAmountSchema,
  TransferSweepGetRequestSchema,
  TransferSweepGetResponseSchema,
  TransferSweepIDSchema,
  TransferSweepListRequestSchema,
  TransferSweepListResponseSchema,
  TransferSweepStatusSchema,
  TransferTypeSchema,
  TransferUserAddressInRequestSchema,
  TransferUserAddressInResponseSchema,
  TransferUserInRequestSchema,
  TransferUserInRequestDeprecatedSchema,
  TransferUserInResponseSchema,
} from '../../components/schemas'
import { TransferModel } from './model'

export const transfer = new Elysia()
  .model({
    ACHClass: ACHClassSchema,
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    DetailedOriginator: DetailedOriginatorSchema,
    InstitutionSupportedNetworks: InstitutionSupportedNetworksSchema,
    Originator: OriginatorSchema,
    PaymentProfileToken: PaymentProfileTokenSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RecurringTransfer: RecurringTransferSchema,
    RecurringTransferID: RecurringTransferIDSchema,
    RecurringTransferNullable: RecurringTransferNullableSchema,
    RequestID: RequestIDSchema,
    Transfer: TransferSchema,
    TransferAccessToken: TransferAccessTokenSchema,
    TransferAccountID: TransferAccountIDSchema,
    TransferAmount: TransferAmountSchema,
    TransferAuthorization: TransferAuthorizationSchema,
    TransferAuthorizationCreateRequest: TransferAuthorizationCreateRequestSchema,
    TransferAuthorizationCreateResponse: TransferAuthorizationCreateResponseSchema,
    TransferAuthorizationDecision: TransferAuthorizationDecisionSchema,
    TransferAuthorizationDecisionRationale: TransferAuthorizationDecisionRationaleSchema,
    TransferAuthorizationDecisionRationaleCode: TransferAuthorizationDecisionRationaleCodeSchema,
    TransferAuthorizationDevice: TransferAuthorizationDeviceSchema,
    TransferAuthorizationGuaranteeDecision: TransferAuthorizationGuaranteeDecisionSchema,
    TransferAuthorizationGuaranteeDecisionRationale:
      TransferAuthorizationGuaranteeDecisionRationaleSchema,
    TransferAuthorizationGuaranteeDecisionRationaleCode:
      TransferAuthorizationGuaranteeDecisionRationaleCodeSchema,
    TransferAuthorizationID: TransferAuthorizationIDSchema,
    TransferAuthorizationIdempotencyKey: TransferAuthorizationIdempotencyKeySchema,
    TransferAuthorizationProposedTransfer: TransferAuthorizationProposedTransferSchema,
    TransferAuthorizationUserInRequest: TransferAuthorizationUserInRequestSchema,
    TransferCancelRequest: TransferCancelRequestSchema,
    TransferCancelResponse: TransferCancelResponseSchema,
    TransferCapabilitiesGetRTP: TransferCapabilitiesGetRTPSchema,
    TransferCapabilitiesGetRequest: TransferCapabilitiesGetRequestSchema,
    TransferCapabilitiesGetResponse: TransferCapabilitiesGetResponseSchema,
    TransferCreateIdempotencyKey: TransferCreateIdempotencyKeySchema,
    TransferCreateRequest: TransferCreateRequestSchema,
    TransferCreateResponse: TransferCreateResponseSchema,
    TransferDevice: TransferDeviceSchema,
    TransferDiligenceStatus: TransferDiligenceStatusSchema,
    TransferEvent: TransferEventSchema,
    TransferEventListRequest: TransferEventListRequestSchema,
    TransferEventListResponse: TransferEventListResponseSchema,
    TransferEventListTransferType: TransferEventListTransferTypeSchema,
    TransferEventSyncRequest: TransferEventSyncRequestSchema,
    TransferEventSyncResponse: TransferEventSyncResponseSchema,
    TransferEventType: TransferEventTypeSchema,
    TransferFailure: TransferFailureSchema,
    TransferFundingAccountIDRequest: TransferFundingAccountIDRequestSchema,
    TransferFundingAccountIDResponse: TransferFundingAccountIDResponseSchema,
    TransferGetRequest: TransferGetRequestSchema,
    TransferGetResponse: TransferGetResponseSchema,
    TransferID: TransferIDSchema,
    TransferIDForRefund: TransferIDForRefundSchema,
    TransferIntentAuthorizationDecision: TransferIntentAuthorizationDecisionSchema,
    TransferIntentCreate: TransferIntentCreateSchema,
    TransferIntentCreateMode: TransferIntentCreateModeSchema,
    TransferIntentCreateNetwork: TransferIntentCreateNetworkSchema,
    TransferIntentCreateRequest: TransferIntentCreateRequestSchema,
    TransferIntentCreateResponse: TransferIntentCreateResponseSchema,
    TransferIntentGet: TransferIntentGetSchema,
    TransferIntentGetFailureReason: TransferIntentGetFailureReasonSchema,
    TransferIntentGetRequest: TransferIntentGetRequestSchema,
    TransferIntentGetResponse: TransferIntentGetResponseSchema,
    TransferIntentStatus: TransferIntentStatusSchema,
    TransferListRequest: TransferListRequestSchema,
    TransferListResponse: TransferListResponseSchema,
    TransferMetadata: TransferMetadataSchema,
    TransferMigrateAccountRequest: TransferMigrateAccountRequestSchema,
    TransferMigrateAccountResponse: TransferMigrateAccountResponseSchema,
    TransferNetwork: TransferNetworkSchema,
    TransferOriginatorCreateRequest: TransferOriginatorCreateRequestSchema,
    TransferOriginatorCreateResponse: TransferOriginatorCreateResponseSchema,
    TransferOriginatorGetRequest: TransferOriginatorGetRequestSchema,
    TransferOriginatorGetResponse: TransferOriginatorGetResponseSchema,
    TransferOriginatorListRequest: TransferOriginatorListRequestSchema,
    TransferOriginatorListResponse: TransferOriginatorListResponseSchema,
    TransferPaymentProfileToken: TransferPaymentProfileTokenSchema,
    TransferQuestionnaireCreateRequest: TransferQuestionnaireCreateRequestSchema,
    TransferQuestionnaireCreateResponse: TransferQuestionnaireCreateResponseSchema,
    TransferRecurringCancelRequest: TransferRecurringCancelRequestSchema,
    TransferRecurringCancelResponse: TransferRecurringCancelResponseSchema,
    TransferRecurringCreateRequest: TransferRecurringCreateRequestSchema,
    TransferRecurringCreateResponse: TransferRecurringCreateResponseSchema,
    TransferRecurringGetRequest: TransferRecurringGetRequestSchema,
    TransferRecurringGetResponse: TransferRecurringGetResponseSchema,
    TransferRecurringIdempotencyKey: TransferRecurringIdempotencyKeySchema,
    TransferRecurringListRequest: TransferRecurringListRequestSchema,
    TransferRecurringListResponse: TransferRecurringListResponseSchema,
    TransferRecurringSchedule: TransferRecurringScheduleSchema,
    TransferRecurringStatus: TransferRecurringStatusSchema,
    TransferRefund: TransferRefundSchema,
    TransferRefundAmount: TransferRefundAmountSchema,
    TransferRefundCancelRequest: TransferRefundCancelRequestSchema,
    TransferRefundCancelResponse: TransferRefundCancelResponseSchema,
    TransferRefundCreateRequest: TransferRefundCreateRequestSchema,
    TransferRefundCreateResponse: TransferRefundCreateResponseSchema,
    TransferRefundGetRequest: TransferRefundGetRequestSchema,
    TransferRefundGetResponse: TransferRefundGetResponseSchema,
    TransferRefundID: TransferRefundIDSchema,
    TransferRefundIdempotencyKey: TransferRefundIdempotencyKeySchema,
    TransferRefundStatus: TransferRefundStatusSchema,
    TransferRepayment: TransferRepaymentSchema,
    TransferRepaymentListRequest: TransferRepaymentListRequestSchema,
    TransferRepaymentListResponse: TransferRepaymentListResponseSchema,
    TransferRepaymentReturn: TransferRepaymentReturnSchema,
    TransferRepaymentReturnListRequest: TransferRepaymentReturnListRequestSchema,
    TransferRepaymentReturnListResponse: TransferRepaymentReturnListResponseSchema,
    TransferScheduleIntervalCount: TransferScheduleIntervalCountSchema,
    TransferScheduleIntervalUnit: TransferScheduleIntervalUnitSchema,
    TransferStatus: TransferStatusSchema,
    TransferSweep: TransferSweepSchema,
    TransferSweepAmount: TransferSweepAmountSchema,
    TransferSweepGetRequest: TransferSweepGetRequestSchema,
    TransferSweepGetResponse: TransferSweepGetResponseSchema,
    TransferSweepID: TransferSweepIDSchema,
    TransferSweepListRequest: TransferSweepListRequestSchema,
    TransferSweepListResponse: TransferSweepListResponseSchema,
    TransferSweepStatus: TransferSweepStatusSchema,
    TransferType: TransferTypeSchema,
    TransferUserAddressInRequest: TransferUserAddressInRequestSchema,
    TransferUserAddressInResponse: TransferUserAddressInResponseSchema,
    TransferUserInRequest: TransferUserInRequestSchema,
    TransferUserInRequestDeprecated: TransferUserInRequestDeprecatedSchema,
    TransferUserInResponse: TransferUserInResponseSchema,
  })
  .post('/transfer/authorization/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferAuthorizationCreateRequest',
    response: { 200: 'TransferAuthorizationCreateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Create a transfer authorization',
      description:
        "Use the `/transfer/authorization/create` endpoint to determine transfer failure risk.\n\nIn Plaid's Sandbox environment the decisions will be returned as follows:\n\n  - To approve a transfer with null rationale code, make an authorization request with an `amount` less than the available balance in the account.\n\n  - To approve a transfer with the rationale code `MANUALLY_VERIFIED_ITEM`, create an Item in Link through the [Same Day Micro-deposits flow](https://plaid.com/docs/auth/coverage/testing/#testing-same-day-micro-deposits).\n\n  - To approve a transfer with the rationale code `ITEM_LOGIN_REQUIRED`, [reset the login for an Item](https://plaid.com/docs/sandbox/#item_login_required).\n\n  - To decline a transfer with the rationale code `NSF`, the available balance on the account must be less than the authorization `amount`. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.\n\n  - To decline a transfer with the rationale code `RISK`, the available balance on the account must be exactly $0. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.\n\n`device.ip_address`, `device.user_agent` are required fields.\n\nFor [Guarantee](https://www.plaid.com/docs//transfer/guarantee/), the following fields are required : `idempotency_key`, `user.phone_number` (optional if `email_address` provided), `user.email_address` (optional if `phone_number` provided), `device.ip_address`, `device.user_agent`, and `user_present`.",
      operationId: 'transferAuthorizationCreate',
    },
  })
  .post('/transfer/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferCancelRequest',
    response: { 200: 'TransferCancelResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Cancel a transfer',
      description:
        'Use the `/transfer/cancel` endpoint to cancel a transfer.  A transfer is eligible for cancellation if the `cancellable` property returned by `/transfer/get` is `true`.',
      operationId: 'transferCancel',
    },
  })
  .post('/transfer/capabilities/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferCapabilitiesGetRequest',
    response: { 200: 'TransferCapabilitiesGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Get RTP eligibility information of a transfer',
      description:
        'Use the `/transfer/capabilities/get` endpoint to determine the RTP eligibility information of a transfer.',
      operationId: 'transferCapabilitiesGet',
    },
  })
  .post('/transfer/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferCreateRequest',
    response: { 200: 'TransferCreateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Create a transfer',
      description: 'Use the `/transfer/create` endpoint to initiate a new transfer.',
      operationId: 'transferCreate',
    },
  })
  .post('/transfer/event/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferEventListRequest',
    response: { 200: 'TransferEventListResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'List transfer events',
      description:
        'Use the `/transfer/event/list` endpoint to get a list of transfer events based on specified filter criteria.',
      operationId: 'transferEventList',
    },
  })
  .post('/transfer/event/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferEventSyncRequest',
    response: { 200: 'TransferEventSyncResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Sync transfer events',
      description:
        '`/transfer/event/sync` allows you to request up to the next 25 transfer events that happened after a specific `event_id`. Use the `/transfer/event/sync` endpoint to guarantee you have seen all transfer events. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://www.plaid.com/docs/auth/coverage/microdeposit-events/).',
      operationId: 'transferEventSync',
    },
  })
  .post('/transfer/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferGetRequest',
    response: { 200: 'TransferGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve a transfer',
      description:
        'The `/transfer/get` endpoint fetches information about the transfer corresponding to the given `transfer_id`.',
      operationId: 'transferGet',
    },
  })
  .post('/transfer/intent/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferIntentCreateRequest',
    response: { 200: 'TransferIntentCreateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Create a transfer intent object to invoke the Transfer UI',
      description:
        'Use the `/transfer/intent/create` endpoint to generate a transfer intent object and invoke the Transfer UI.',
      operationId: 'transferIntentCreate',
    },
  })
  .post('/transfer/intent/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferIntentGetRequest',
    response: { 200: 'TransferIntentGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve more information about a transfer intent',
      description:
        'Use the `/transfer/intent/get` endpoint to retrieve more information about a transfer intent.',
      operationId: 'transferIntentGet',
    },
  })
  .post('/transfer/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferListRequest',
    response: { 200: 'TransferListResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'List transfers',
      description:
        'Use the `/transfer/list` endpoint to see a list of all your transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired transfers.\n',
      operationId: 'transferList',
    },
  })
  .post('/transfer/migrate_account', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferMigrateAccountRequest',
    response: { 200: 'TransferMigrateAccountResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Migrate account into Transfers',
      description:
        'As an alternative to adding Items via Link, you can also use the `/transfer/migrate_account` endpoint to migrate known account and routing numbers to Plaid Items.  Note that Items created in this way are not compatible with endpoints for other products, such as `/accounts/balance/get`, and can only be used with Transfer endpoints.  If you require access to other endpoints, create the Item through Link instead.  Access to `/transfer/migrate_account` is not enabled by default; to obtain access, contact your Plaid Account Manager.',
      operationId: 'transferMigrateAccount',
    },
  })
  .post('/transfer/originator/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferOriginatorCreateRequest',
    response: { 200: 'TransferOriginatorCreateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Create a new originator',
      description:
        'Use the `/transfer/originator/create` endpoint to create a new originator and return an `originator_client_id`.',
      operationId: 'transferOriginatorCreate',
    },
  })
  .post('/transfer/originator/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferOriginatorGetRequest',
    response: { 200: 'TransferOriginatorGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: "Get status of an originator's onboarding",
      description:
        "The `/transfer/originator/get` endpoint gets status updates for an originator's onboarding process. This information is also available via the Transfer page on the Plaid dashboard.",
      operationId: 'transferOriginatorGet',
    },
  })
  .post('/transfer/originator/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferOriginatorListRequest',
    response: { 200: 'TransferOriginatorListResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: "Get status of all originators' onboarding",
      description:
        "The `/transfer/originator/list` endpoint gets status updates for all of your originators' onboarding. This information is also available via the Plaid dashboard.",
      operationId: 'transferOriginatorList',
    },
  })
  .post('/transfer/questionnaire/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferQuestionnaireCreateRequest',
    response: { 200: 'TransferQuestionnaireCreateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Generate a Plaid-hosted onboarding UI URL.',
      description:
        'The `/transfer/questionnaire/create` endpoint generates a Plaid-hosted onboarding UI URL. Redirect the originator to this URL to provide their due diligence information and agree to Plaid’s terms for ACH money movement.',
      operationId: 'transferQuestionnaireCreate',
    },
  })
  .post('/transfer/recurring/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferRecurringCancelRequest',
    response: { 200: 'TransferRecurringCancelResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Cancel a recurring transfer.',
      description:
        "Use the `/transfer/recurring/cancel` endpoint to cancel a recurring transfer.  Scheduled transfer that hasn't been submitted to bank will be cancelled.",
      operationId: 'transferRecurringCancel',
    },
  })
  .post('/transfer/recurring/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferRecurringCreateRequest',
    response: { 200: 'TransferRecurringCreateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Create a recurring transfer',
      description:
        'Use the `/transfer/recurring/create` endpoint to initiate a new recurring transfer.',
      operationId: 'transferRecurringCreate',
    },
  })
  .post('/transfer/recurring/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferRecurringGetRequest',
    response: { 200: 'TransferRecurringGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve a recurring transfer',
      description:
        'The `/transfer/recurring/get` fetches information about the recurring transfer corresponding to the given `recurring_transfer_id`.',
      operationId: 'transferRecurringGet',
    },
  })
  .post('/transfer/recurring/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferRecurringListRequest',
    response: { 200: 'TransferRecurringListResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'List recurring transfers',
      description:
        'Use the `/transfer/recurring/list` endpoint to see a list of all your recurring transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired recurring transfers.\n',
      operationId: 'transferRecurringList',
    },
  })
  .post('/transfer/refund/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferRefundCancelRequest',
    response: { 200: 'TransferRefundCancelResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Cancel a refund',
      description:
        'Use the `/transfer/refund/cancel` endpoint to cancel a refund.  A refund is eligible for cancellation if it has not yet been submitted to the payment network.',
      operationId: 'transferRefundCancel',
    },
  })
  .post('/transfer/refund/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferRefundCreateRequest',
    response: { 200: 'TransferRefundCreateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Create a refund',
      description:
        "Use the `/transfer/refund/create` endpoint to create a refund for a transfer. A transfer can be refunded if the transfer was initiated in the past 180 days.\n\nProcessing of the refund will not occur until at least 3 business days following the transfer's settlement date, plus any hold/settlement delays. This 3-day window helps better protect your business from regular ACH returns. Consumer initiated returns (unauthorized returns) could still happen for about 60 days from the settlement date. If the original transfer is canceled, returned or failed, all pending refunds will automatically be canceled. Processed refunds cannot be revoked.",
      operationId: 'transferRefundCreate',
    },
  })
  .post('/transfer/refund/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferRefundGetRequest',
    response: { 200: 'TransferRefundGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve a refund',
      description:
        'The `/transfer/refund/get` endpoint fetches information about the refund corresponding to the given `refund_id`.',
      operationId: 'transferRefundGet',
    },
  })
  .post('/transfer/repayment/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferRepaymentListRequest',
    response: { 200: 'TransferRepaymentListResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Lists historical repayments',
      description:
        'The `/transfer/repayment/list` endpoint fetches repayments matching the given filters. Repayments are returned in reverse-chronological order (most recent first) starting at the given `start_time`.',
      operationId: 'transferRepaymentList',
    },
  })
  .post('/transfer/repayment/return/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferRepaymentReturnListRequest',
    response: { 200: 'TransferRepaymentReturnListResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'List the returns included in a repayment',
      description:
        'The `/transfer/repayment/return/list` endpoint retrieves the set of returns that were batched together into the specified repayment. The sum of amounts of returns retrieved by this request equals the amount of the repayment.',
      operationId: 'transferRepaymentReturnList',
    },
  })
  .post('/transfer/sweep/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferSweepGetRequest',
    response: { 200: 'TransferSweepGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve a sweep',
      description:
        'The `/transfer/sweep/get` endpoint fetches a sweep corresponding to the given `sweep_id`.',
      operationId: 'transferSweepGet',
    },
  })
  .post('/transfer/sweep/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferSweepListRequest',
    response: { 200: 'TransferSweepListResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'List sweeps',
      description: 'The `/transfer/sweep/list` endpoint fetches sweeps matching the given filters.',
      operationId: 'transferSweepList',
    },
  })
