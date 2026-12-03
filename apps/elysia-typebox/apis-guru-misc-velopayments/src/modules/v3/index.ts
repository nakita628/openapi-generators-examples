import { Elysia, t } from 'elysia'
import {
  AcceptedPaymentV3Schema,
  AutoTopUpConfigV3Schema,
  ChallengeV3Schema,
  CompanyV3Schema,
  CreateIndividualV3Schema,
  CreateIndividualV3NameSchema,
  CreatePayeeAddressV3Schema,
  CreatePayeeV3Schema,
  CreatePayeesCSVResponseV3Schema,
  CreatePayeesCSVResponseV3RejectedCsvRowsSchema,
  CreatePayeesRequestV3Schema,
  CreatePaymentChannelV3Schema,
  CreatePayoutRequestV3Schema,
  ErrorSchema,
  ErrorDataSchema,
  FailedPayeeV3Schema,
  FailedSubmissionV3Schema,
  FundingRequestV3Schema,
  FxSummaryV3Schema,
  GetPayeeListResponseCompanyV3Schema,
  GetPayeeListResponseIndividualV3Schema,
  GetPayeeListResponseV3Schema,
  GetPaymentsForPayoutResponseV3Schema,
  GetPaymentsForPayoutResponseV3PageSchema,
  GetPaymentsForPayoutResponseV3SummarySchema,
  GetPayoutsResponseV3Schema,
  GetPayoutsResponseV3LinksSchema,
  GetPayoutsResponseV3PageSchema,
  IndividualV3Schema,
  IndividualV3NameSchema,
  InstructPayoutRequestV3Schema,
  InvitePayeeRequestV3Schema,
  ListPaymentsResponseV3Schema,
  ListPaymentsResponseV3PageSchema,
  ListSourceAccountResponseV3Schema,
  ListSourceAccountResponseV3LinksSchema,
  LocalisationDetailsSchema,
  NameV3Schema,
  NotificationsV3Schema,
  PagedPayeeInvitationStatusResponseV3Schema,
  PagedPayeeInvitationStatusResponseV3PageSchema,
  PagedPayeeResponseV3Schema,
  PagedPayeeResponseV3LinksSchema,
  PagedPayeeResponseV3PageSchema,
  PagedPayeeResponseV3SummarySchema,
  PagedPaymentsResponseV3Schema,
  PagedUserResponsePageSchema,
  PayableIssueV3Schema,
  PayeeAddressV3Schema,
  PayeeDeltaResponseV3Schema,
  PayeeDeltaResponseV3LinksSchema,
  PayeeDeltaResponseV3PageSchema,
  PayeeDeltaV3Schema,
  PayeeDetailResponseV3Schema,
  PayeeInvitationStatusResponseV3Schema,
  PayeePayorRefV3Schema,
  PayeeTypeEnumSchema,
  PaymentEventResponseV3Schema,
  PaymentInstructionV3Schema,
  PaymentResponseV3Schema,
  PaymentV3Schema,
  PayoutCompanyV3Schema,
  PayoutIndividualV3Schema,
  PayoutNameV3Schema,
  PayoutPayeeV3Schema,
  PayoutScheduleV3Schema,
  PayoutSummaryAuditV3Schema,
  PayoutSummaryResponseV3Schema,
  QueryBatchResponseV3Schema,
  QuoteFxSummaryV3Schema,
  QuoteResponseV3Schema,
  RejectedPaymentV3Schema,
  SchedulePayoutRequestV3Schema,
  SetNotificationsRequest2Schema,
  SourceAccountResponseV3Schema,
  SourceAccountSummaryV3Schema,
  SourceAccountV3Schema,
  TransferRequestV3Schema,
  UpdatePayeeDetailsRequestV3Schema,
  UpdateRemoteIdRequestV3Schema,
  InlineResponse400Schema,
  InlineResponse401Schema,
  InlineResponse403Schema,
  InlineResponse404Schema,
  InlineResponse409Schema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    AcceptedPaymentV3: AcceptedPaymentV3Schema,
    AutoTopUpConfigV3: AutoTopUpConfigV3Schema,
    ChallengeV3: ChallengeV3Schema,
    CompanyV3: CompanyV3Schema,
    CreateIndividualV3: CreateIndividualV3Schema,
    CreateIndividualV3Name: CreateIndividualV3NameSchema,
    CreatePayeeAddressV3: CreatePayeeAddressV3Schema,
    CreatePayeeV3: CreatePayeeV3Schema,
    CreatePayeesCSVResponseV3: CreatePayeesCSVResponseV3Schema,
    CreatePayeesCSVResponseV3RejectedCsvRows: CreatePayeesCSVResponseV3RejectedCsvRowsSchema,
    CreatePayeesRequestV3: CreatePayeesRequestV3Schema,
    CreatePaymentChannelV3: CreatePaymentChannelV3Schema,
    CreatePayoutRequestV3: CreatePayoutRequestV3Schema,
    Error: ErrorSchema,
    ErrorData: ErrorDataSchema,
    FailedPayeeV3: FailedPayeeV3Schema,
    FailedSubmissionV3: FailedSubmissionV3Schema,
    FundingRequestV3: FundingRequestV3Schema,
    FxSummaryV3: FxSummaryV3Schema,
    GetPayeeListResponseCompanyV3: GetPayeeListResponseCompanyV3Schema,
    GetPayeeListResponseIndividualV3: GetPayeeListResponseIndividualV3Schema,
    GetPayeeListResponseV3: GetPayeeListResponseV3Schema,
    GetPaymentsForPayoutResponseV3: GetPaymentsForPayoutResponseV3Schema,
    GetPaymentsForPayoutResponseV3Page: GetPaymentsForPayoutResponseV3PageSchema,
    GetPaymentsForPayoutResponseV3Summary: GetPaymentsForPayoutResponseV3SummarySchema,
    GetPayoutsResponseV3: GetPayoutsResponseV3Schema,
    GetPayoutsResponseV3Links: GetPayoutsResponseV3LinksSchema,
    GetPayoutsResponseV3Page: GetPayoutsResponseV3PageSchema,
    IndividualV3: IndividualV3Schema,
    IndividualV3Name: IndividualV3NameSchema,
    InstructPayoutRequestV3: InstructPayoutRequestV3Schema,
    InvitePayeeRequestV3: InvitePayeeRequestV3Schema,
    ListPaymentsResponseV3: ListPaymentsResponseV3Schema,
    ListPaymentsResponseV3Page: ListPaymentsResponseV3PageSchema,
    ListSourceAccountResponseV3: ListSourceAccountResponseV3Schema,
    ListSourceAccountResponseV3Links: ListSourceAccountResponseV3LinksSchema,
    LocalisationDetails: LocalisationDetailsSchema,
    NameV3: NameV3Schema,
    NotificationsV3: NotificationsV3Schema,
    PagedPayeeInvitationStatusResponseV3: PagedPayeeInvitationStatusResponseV3Schema,
    PagedPayeeInvitationStatusResponseV3Page: PagedPayeeInvitationStatusResponseV3PageSchema,
    PagedPayeeResponseV3: PagedPayeeResponseV3Schema,
    PagedPayeeResponseV3Links: PagedPayeeResponseV3LinksSchema,
    PagedPayeeResponseV3Page: PagedPayeeResponseV3PageSchema,
    PagedPayeeResponseV3Summary: PagedPayeeResponseV3SummarySchema,
    PagedPaymentsResponseV3: PagedPaymentsResponseV3Schema,
    PagedUserResponsePage: PagedUserResponsePageSchema,
    PayableIssueV3: PayableIssueV3Schema,
    PayeeAddressV3: PayeeAddressV3Schema,
    PayeeDeltaResponseV3: PayeeDeltaResponseV3Schema,
    PayeeDeltaResponseV3Links: PayeeDeltaResponseV3LinksSchema,
    PayeeDeltaResponseV3Page: PayeeDeltaResponseV3PageSchema,
    PayeeDeltaV3: PayeeDeltaV3Schema,
    PayeeDetailResponseV3: PayeeDetailResponseV3Schema,
    PayeeInvitationStatusResponseV3: PayeeInvitationStatusResponseV3Schema,
    PayeePayorRefV3: PayeePayorRefV3Schema,
    PayeeTypeEnum: PayeeTypeEnumSchema,
    PaymentEventResponseV3: PaymentEventResponseV3Schema,
    PaymentInstructionV3: PaymentInstructionV3Schema,
    PaymentResponseV3: PaymentResponseV3Schema,
    PaymentV3: PaymentV3Schema,
    PayoutCompanyV3: PayoutCompanyV3Schema,
    PayoutIndividualV3: PayoutIndividualV3Schema,
    PayoutNameV3: PayoutNameV3Schema,
    PayoutPayeeV3: PayoutPayeeV3Schema,
    PayoutScheduleV3: PayoutScheduleV3Schema,
    PayoutSummaryAuditV3: PayoutSummaryAuditV3Schema,
    PayoutSummaryResponseV3: PayoutSummaryResponseV3Schema,
    QueryBatchResponseV3: QueryBatchResponseV3Schema,
    QuoteFxSummaryV3: QuoteFxSummaryV3Schema,
    QuoteResponseV3: QuoteResponseV3Schema,
    RejectedPaymentV3: RejectedPaymentV3Schema,
    SchedulePayoutRequestV3: SchedulePayoutRequestV3Schema,
    SetNotificationsRequest2: SetNotificationsRequest2Schema,
    SourceAccountResponseV3: SourceAccountResponseV3Schema,
    SourceAccountSummaryV3: SourceAccountSummaryV3Schema,
    SourceAccountV3: SourceAccountV3Schema,
    TransferRequestV3: TransferRequestV3Schema,
    UpdatePayeeDetailsRequestV3: UpdatePayeeDetailsRequestV3Schema,
    UpdateRemoteIdRequestV3: UpdateRemoteIdRequestV3Schema,
    InlineResponse400: InlineResponse400Schema,
    InlineResponse401: InlineResponse401Schema,
    InlineResponse403: InlineResponse403Schema,
    InlineResponse404: InlineResponse404Schema,
    InlineResponse409: InlineResponse409Schema,
  })
  .get('/v3/payees', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.listPayeesV3Query,
    response: {
      200: 'PagedPayeeResponseV3',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payees'],
      summary: 'List Payees',
      description:
        '<p>Use v4 instead</p>\nGet a paginated response listing the payees for a payor.\n',
      operationId: 'listPayeesV3',
    },
  })
  .post('/v3/payees', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePayeesRequestV3',
    response: {
      201: 'CreatePayeesCSVResponseV3',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payee Invitation'],
      summary: 'Initiate Payee Creation',
      description:
        '<p>Use v4 instead</p>\nInitiate the process of creating 1 to 2000 payees in a batch Use the response location header to query\nfor status (201 - Created, 400 - invalid request body. In addition to standard semantic validations, a\n400 will also result if there is a duplicate remote id within the batch / if there is a duplicate email\nwithin the batch, i.e. if there is a conflict between the data provided for one payee within the batch and\nthat provided for another payee within the same batch). The validation at this stage is intra-batch only.\nValidation against payees who have already been invited occurs subsequently during processing of the batch.\n',
      operationId: 'createPayeeV3',
    },
  })
  .get('/v3/payees/batch/:batchId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.queryBatchStatusV3Params,
    response: {
      200: 'QueryBatchResponseV3',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payee Invitation'],
      summary: 'Query Batch Status',
      description:
        '<p>Use v4 instead</p>\nFetch the status of a specific batch of payees. The batch is fully processed when status is ACCEPTED and pendingCount is 0 ( 200 - OK, 404 - batch not found ).\n',
      operationId: 'queryBatchStatusV3',
    },
  })
  .get('/v3/payees/deltas', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.listPayeeChangesV3Query,
    response: { 200: 'PayeeDeltaResponseV3', 400: t.Void() },
    detail: {
      tags: ['Payees'],
      summary: 'List Payee Changes',
      description:
        '<p>Use v4 instead</p>\n<p>Get a paginated response listing payee changes.</p>\n',
      operationId: 'listPayeeChangesV3',
    },
  })
  .get('/v3/payees/payors/:payorId/invitationStatus', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.getPayeesInvitationStatusV3Params,
    query: V3Model.getPayeesInvitationStatusV3Query,
    response: {
      200: 'PagedPayeeInvitationStatusResponseV3',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payee Invitation'],
      summary: 'Get Payee Invitation Status',
      description:
        '<p>Use v4 instead</p>\n<p>Returns a filtered, paginated list of payees associated with a payor, along with invitation status and grace period end date.</p>\n',
      operationId: 'getPayeesInvitationStatusV3',
    },
  })
  .get('/v3/payees/:payeeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.getPayeeByIdV3Params,
    query: V3Model.getPayeeByIdV3Query,
    response: { 200: 'PayeeDetailResponseV3', 404: t.Void() },
    detail: {
      tags: ['Payees'],
      summary: 'Get Payee by Id',
      description: '<p>Use v4 instead</p>\n<p>Get Payee by Id</p>\n',
      operationId: 'getPayeeByIdV3',
    },
  })
  .delete('/v3/payees/:payeeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deletePayeeByIdV3Params,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payees'],
      summary: 'Delete Payee by Id',
      description:
        '<p>Use v4 instead</p>\n<p>This API will delete Payee by Id (UUID). Deletion by ID is not allowed if:</p>\n<p>* Payee ID is not found</p>\n<p>* If Payee has not been on-boarded</p>\n<p>* If Payee is in grace period</p>\n<p>* If Payee has existing payments</p>\n',
      operationId: 'deletePayeeByIdV3',
    },
  })
  .post('/v3/payees/:payeeId/invite', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.resendPayeeInviteV3Params,
    body: 'InvitePayeeRequestV3',
    response: {
      200: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
      409: 'InlineResponse409',
    },
    detail: {
      tags: ['Payee Invitation'],
      summary: 'Resend Payee Invite',
      description:
        '<p>Use v4 instead</p>\n<p>Resend an invite to the Payee The payee must have already been invited by the payor and not yet accepted or declined</p>\n<p>Any previous invites to the payee by this Payor will be invalidated</p>\n',
      operationId: 'resendPayeeInviteV3',
    },
  })
  .post('/v3/payees/:payeeId/payeeDetailsUpdate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.payeeDetailsUpdateV3Params,
    body: 'UpdatePayeeDetailsRequestV3',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payees'],
      summary: 'Update Payee Details',
      description: '<p>Use v4 instead</p>\n<p>Update payee details for the given Payee Id.<p>\n',
      operationId: 'payeeDetailsUpdateV3',
    },
  })
  .post('/v3/payees/:payeeId/remoteIdUpdate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.postV3PayeesByPayeeIdRemoteIdUpdateParams,
    body: 'UpdateRemoteIdRequestV3',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
      409: 'InlineResponse409',
    },
    detail: {
      tags: ['Payees'],
      summary: 'Update Payee Remote Id',
      description: '<p>Use v4 instead</p>\n<p>Update the remote Id for the given Payee Id.</p>\n',
      operationId: 'postV3PayeesByPayeeIdRemoteIdUpdate',
    },
  })
  .get('/v3/paymentaudit/payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.listPaymentsAuditV3Query,
    response: {
      200: 'ListPaymentsResponseV3',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
    },
    detail: {
      tags: ['Payment Audit Service (Deprecated)'],
      summary: 'V3 Get List of Payments',
      description: 'Deprecated (use /v4/paymentaudit/payments instead)',
      operationId: 'listPaymentsAuditV3',
    },
  })
  .get('/v3/paymentaudit/payments/:paymentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.getPaymentDetailsV3Params,
    query: V3Model.getPaymentDetailsV3Query,
    response: {
      200: 'PaymentResponseV3',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payment Audit Service (Deprecated)'],
      summary: 'V3 Get Payment',
      description: 'Deprecated (use /v4/paymentaudit/payments/<paymentId> instead)',
      operationId: 'getPaymentDetailsV3',
    },
  })
  .get('/v3/paymentaudit/payouts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.getPayoutsForPayorV3Query,
    response: {
      200: 'GetPayoutsResponseV3',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payment Audit Service (Deprecated)'],
      summary: 'V3 Get Payouts for Payor',
      description: 'Deprecated (use /v4/paymentaudit/payouts instead)',
      operationId: 'getPayoutsForPayorV3',
    },
  })
  .get('/v3/paymentaudit/payouts/:payoutId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.getPaymentsForPayout_PA_V3Params,
    query: V3Model.getPaymentsForPayout_PA_V3Query,
    response: {
      200: 'GetPaymentsForPayoutResponseV3',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payment Audit Service (Deprecated)'],
      summary: 'V3 Get Payments for Payout',
      description: 'Deprecated (use /v4/paymentaudit/payouts/<payoutId> instead)',
      operationId: 'getPaymentsForPayout_PA_V3',
    },
  })
  .get('/v3/paymentaudit/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.exportTransactionsCSVV3Query,
    response: {
      200: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
    },
    detail: {
      tags: ['Payment Audit Service (Deprecated)'],
      summary: 'V3 Export Transactions',
      description: 'Deprecated (use /v4/paymentaudit/transactions instead)',
      operationId: 'exportTransactionsCSVV3',
    },
  })
  .post('/v3/payouts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePayoutRequestV3',
    response: {
      202: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
    },
    detail: {
      tags: ['Payouts'],
      summary: 'Submit Payout',
      description:
        "<p>Create a new payout and return a location header with a link to the payout</p>\n<p>Basic validation of the payout is performed before returning but more comprehensive validation is done asynchronously</p>\n<p>The results can be obtained by issuing a HTTP GET to the URL returned in the location header</p>\n<p>**NOTE:** amount values in payments must be in 'minor units' format. E.g. cents for USD, pence for GBP etc with no decimal places</p>\n",
      operationId: 'submitPayoutV3',
    },
  })
  .get('/v3/payouts/:payoutId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getPayoutSummaryV3Params,
    response: {
      200: 'PayoutSummaryResponseV3',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payouts'],
      summary: 'Get Payout Summary',
      description: 'Get payout summary - returns the current state of the payout.',
      operationId: 'getPayoutSummaryV3',
    },
  })
  .post('/v3/payouts/:payoutId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.instructPayoutV3Params,
    body: 'InstructPayoutRequestV3',
    response: {
      202: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
      409: 'InlineResponse409',
    },
    detail: {
      tags: ['Payouts'],
      summary: 'Instruct Payout',
      description: 'Instruct a payout to be made for the specified payoutId.',
      operationId: 'instructPayoutV3',
    },
  })
  .delete('/v3/payouts/:payoutId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.withdrawPayoutV3Params,
    response: {
      202: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payouts'],
      summary: 'Withdraw Payout',
      description:
        'Withdraw Payout will remove the payout details from the rails but the payout will still be accessible in payout service in WITHDRAWN status.',
      operationId: 'withdrawPayoutV3',
    },
  })
  .get('/v3/payouts/:payoutId/payments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.getPaymentsForPayoutV3Params,
    query: V3Model.getPaymentsForPayoutV3Query,
    response: { 200: 'PagedPaymentsResponseV3', 404: 'InlineResponse404' },
    detail: {
      tags: ['Payouts'],
      summary: 'Retrieve payments for a payout',
      description: 'Retrieve payments for a payout',
      operationId: 'getPaymentsForPayoutV3',
    },
  })
  .post('/v3/payouts/:payoutId/quote', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.createQuoteForPayoutV3Params,
    response: { 200: 'QuoteResponseV3', 404: 'InlineResponse404', 409: 'InlineResponse409' },
    detail: {
      tags: ['Payouts'],
      summary: 'Create a quote for the payout',
      description: 'Create quote for a payout',
      operationId: 'createQuoteForPayoutV3',
    },
  })
  .post('/v3/payouts/:payoutId/schedule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.scheduleForPayoutParams,
    body: 'SchedulePayoutRequestV3',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
      409: 'InlineResponse409',
    },
    detail: {
      tags: ['Payouts'],
      summary: 'Schedule a payout',
      description:
        '<p>Schedule a payout for auto-instruction in the future\nor update existing payout schedule if the payout has been scheduled before.</p>\n',
      operationId: 'scheduleForPayout',
    },
  })
  .delete('/v3/payouts/:payoutId/schedule', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deschedulePayoutParams,
    response: {
      204: t.Void(),
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
      409: 'InlineResponse409',
    },
    detail: {
      tags: ['Payouts'],
      summary: 'Deschedule a payout',
      description: 'Remove the schedule for a scheduled payout',
      operationId: 'deschedulePayout',
    },
  })
  .get('/v3/sourceAccounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.getSourceAccountsV3Query,
    response: {
      200: 'ListSourceAccountResponseV3',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Source Accounts'],
      summary: 'Get list of source accounts',
      description: 'List source accounts.',
      operationId: 'getSourceAccountsV3',
    },
  })
  .get('/v3/sourceAccounts/:sourceAccountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getSourceAccountV3Params,
    response: {
      200: 'SourceAccountResponseV3',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Source Accounts'],
      summary: 'Get details about given source account.',
      description: 'Get details about given source account.',
      operationId: 'getSourceAccountV3',
    },
  })
  .delete('/v3/sourceAccounts/:sourceAccountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteSourceAccountV3Params,
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
      409: 'InlineResponse409',
    },
    detail: {
      tags: ['Funding Manager Private'],
      summary: 'Delete a source account by ID',
      description: 'Mark a source account as deleted by ID',
      operationId: 'deleteSourceAccountV3',
    },
  })
  .post('/v3/sourceAccounts/:sourceAccountId/fundingRequest', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.createFundingRequestV3Params,
    body: 'FundingRequestV3',
    response: {
      202: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Funding'],
      summary: 'Create Funding Request',
      description:
        '<p>Instruct a funding request to transfer funds from the payor’s funding bank to the payor’s balance held within Velo</p>\n',
      operationId: 'createFundingRequestV3',
    },
  })
  .post('/v3/sourceAccounts/:sourceAccountId/notifications', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.setNotificationsRequestV3Params,
    body: 'SetNotificationsRequest2',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Source Accounts'],
      summary: 'Set notifications',
      description:
        '<p>Set notifications for a given source account</p>\n<p>If the balance falls below the amount set in the request an email notification will be sent to the email address registered in the payor profile</p>\n',
      operationId: 'setNotificationsRequestV3',
    },
  })
  .post('/v3/sourceAccounts/:sourceAccountId/transfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.transferFundsV3Params,
    body: 'TransferRequestV3',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Source Accounts'],
      summary: 'Transfer Funds between source accounts',
      description:
        "Transfer funds between source accounts for a Payor. The 'from' source account is identified in the URL, and is the account which will be debited. The 'to' (destination) source account is in the body, and is the account which will be credited. Both source accounts must belong to the same Payor. There must be sufficient balance in the 'from' source account, otherwise the transfer attempt will fail.",
      operationId: 'transferFundsV3',
    },
  })
