import { Elysia, t } from 'elysia'
import {
  AccessTokenResponseSchema,
  AccessTokenValidationRequestSchema,
  AuthResponseSchema,
  CategorySchema,
  CreatePayorLinkRequestSchema,
  CreateWebhookRequestSchema,
  ErrorSchema,
  ErrorDataSchema,
  ErrorResponseSchema,
  FundingAuditSchema,
  FundingEventSchema,
  FundingPayorStatusAuditResponseSchema,
  FundingResponseSchema,
  GetFundingsResponseSchema,
  GetFundingsResponseLinksSchema,
  GetPayoutStatisticsSchema,
  IsoCurrencySchema,
  LinkForResponseSchema,
  LocalisationDetailsSchema,
  MFADetailsSchema,
  MFATypeSchema,
  PageForResponseSchema,
  PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema,
  PagedPayeeInvitationStatusResponseV3PageSchema,
  PagedPayeeResponseV3LinksSchema,
  PagedUserResponsePageSchema,
  PaymentChannelCountrySchema,
  PaymentChannelRuleSchema,
  PaymentChannelRulesResponseSchema,
  PaymentDeltaResponseV1Schema,
  PaymentDeltaV1Schema,
  PayorAddressSchema,
  PayorBrandingResponseSchema,
  PayorCreateApiKeyRequestSchema,
  PayorCreateApiKeyResponseSchema,
  PayorCreateApplicationRequestSchema,
  PayorEmailOptOutRequestSchema,
  PayorLinksResponseSchema,
  PayorLinksResponseLinksSchema,
  PayorLinksResponsePayorsSchema,
  PayorV1Schema,
  PingResponseSchema,
  ResetPasswordRequestSchema,
  SetNotificationsRequestSchema,
  SupportedCountriesResponseSchema,
  SupportedCountrySchema,
  TransmissionTypesSchema,
  UpdateWebhookRequestSchema,
  UserInfoSchema,
  UserType2Schema,
  WebhookResponseSchema,
  WebhooksResponseSchema,
  WithdrawPaymentRequestSchema,
  InlineResponse400Schema,
  InlineResponse401Schema,
  InlineResponse403Schema,
  InlineResponse404Schema,
  InlineResponse409Schema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AccessTokenResponse: AccessTokenResponseSchema,
    AccessTokenValidationRequest: AccessTokenValidationRequestSchema,
    AuthResponse: AuthResponseSchema,
    Category: CategorySchema,
    CreatePayorLinkRequest: CreatePayorLinkRequestSchema,
    CreateWebhookRequest: CreateWebhookRequestSchema,
    Error: ErrorSchema,
    ErrorData: ErrorDataSchema,
    ErrorResponse: ErrorResponseSchema,
    FundingAudit: FundingAuditSchema,
    FundingEvent: FundingEventSchema,
    FundingPayorStatusAuditResponse: FundingPayorStatusAuditResponseSchema,
    FundingResponse: FundingResponseSchema,
    GetFundingsResponse: GetFundingsResponseSchema,
    GetFundingsResponseLinks: GetFundingsResponseLinksSchema,
    GetPayoutStatistics: GetPayoutStatisticsSchema,
    IsoCurrency: IsoCurrencySchema,
    LinkForResponse: LinkForResponseSchema,
    LocalisationDetails: LocalisationDetailsSchema,
    MFADetails: MFADetailsSchema,
    MFAType: MFATypeSchema,
    PageForResponse: PageForResponseSchema,
    PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponse:
      PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema,
    PagedPayeeInvitationStatusResponseV3Page: PagedPayeeInvitationStatusResponseV3PageSchema,
    PagedPayeeResponseV3Links: PagedPayeeResponseV3LinksSchema,
    PagedUserResponsePage: PagedUserResponsePageSchema,
    PaymentChannelCountry: PaymentChannelCountrySchema,
    PaymentChannelRule: PaymentChannelRuleSchema,
    PaymentChannelRulesResponse: PaymentChannelRulesResponseSchema,
    PaymentDeltaResponseV1: PaymentDeltaResponseV1Schema,
    PaymentDeltaV1: PaymentDeltaV1Schema,
    PayorAddress: PayorAddressSchema,
    PayorBrandingResponse: PayorBrandingResponseSchema,
    PayorCreateApiKeyRequest: PayorCreateApiKeyRequestSchema,
    PayorCreateApiKeyResponse: PayorCreateApiKeyResponseSchema,
    PayorCreateApplicationRequest: PayorCreateApplicationRequestSchema,
    PayorEmailOptOutRequest: PayorEmailOptOutRequestSchema,
    PayorLinksResponse: PayorLinksResponseSchema,
    PayorLinksResponseLinks: PayorLinksResponseLinksSchema,
    PayorLinksResponsePayors: PayorLinksResponsePayorsSchema,
    PayorV1: PayorV1Schema,
    PingResponse: PingResponseSchema,
    ResetPasswordRequest: ResetPasswordRequestSchema,
    SetNotificationsRequest: SetNotificationsRequestSchema,
    SupportedCountriesResponse: SupportedCountriesResponseSchema,
    SupportedCountry: SupportedCountrySchema,
    TransmissionTypes: TransmissionTypesSchema,
    UpdateWebhookRequest: UpdateWebhookRequestSchema,
    UserInfo: UserInfoSchema,
    UserType2: UserType2Schema,
    WebhookResponse: WebhookResponseSchema,
    WebhooksResponse: WebhooksResponseSchema,
    WithdrawPaymentRequest: WithdrawPaymentRequestSchema,
    InlineResponse400: InlineResponse400Schema,
    InlineResponse401: InlineResponse401Schema,
    InlineResponse403: InlineResponse403Schema,
    InlineResponse404: InlineResponse404Schema,
    InlineResponse409: InlineResponse409Schema,
  })
  .post('/v1/authenticate', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.veloAuthQuery,
    response: { 200: 'AuthResponse' },
    detail: {
      tags: ['Login'],
      summary: 'Authentication endpoint',
      description:
        '<p>Use this endpoint to obtain an access token for calling Velo Payments APIs. </p>\n<p>You need your API key and API secret issued by Velo</p>\n<p>To login and get an access token the API key and API secret must be Base64 encoded by concatenating them with a colon between them</p>\n<p>e.g. Given an ApiKey: 44a9537d-d55d-4b47-8082-14061c2bcdd8 and ApiSecret: c396b26b-137a-44fd-87f5-34631f8fd529</p>\n<p>Using a Base64 encode function Base64Encoder().encode("44a9537d-d55d-4b47-8082-14061c2bcdd8:c396b26b-137a-44fd-87f5-34631f8fd529")</p>\n<p>Included as a Basic Authorization header: -H "Authorization: Basic NDRhOTUzN2QtZDU1ZC00YjQ3LTgwODItMTQwNjFjMmJjZGQ4OmMzOTZiMjZiLTEzN2EtNDRmZC04N2Y1LTM0NjMxZjhmZDUyOQ==" </p>\n',
      operationId: 'veloAuth',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/v1/deltas/fundings', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listFundingAuditDeltasQuery,
    response: {
      200: 'PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponse',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
    },
    detail: {
      tags: ['Funding'],
      summary: 'Get Funding Audit Delta',
      description: 'Get funding audit deltas for a payor',
      operationId: 'listFundingAuditDeltas',
    },
  })
  .get('/v1/deltas/payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listPaymentChangesQuery,
    response: { 200: 'PaymentDeltaResponseV1', 400: t.Void() },
    detail: {
      tags: ['Payment Audit Service (Deprecated)'],
      summary: 'V1 List Payment Changes',
      description: 'Deprecated (use /v4/payments/deltas instead)',
      operationId: 'listPaymentChanges',
    },
  })
  .get('/v1/fundings/:fundingId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFundingByIdV1Params,
    response: {
      200: 'FundingResponse',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Funding'],
      summary: 'Get Funding',
      description: 'Get Funding by Id',
      operationId: 'getFundingByIdV1',
    },
  })
  .post('/v1/logout', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: 'InlineResponse401', 403: 'InlineResponse403' },
    detail: {
      tags: ['Login'],
      summary: 'Logout',
      description:
        '<p>Given a valid access token in the header then log out the authenticated user or client </p>\n<p>Will revoke the token</p>\n',
      operationId: 'logout',
    },
  })
  .post('/v1/password/reset', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ResetPasswordRequest',
    response: { 204: t.Void(), 400: 'InlineResponse400' },
    detail: {
      tags: ['Login'],
      summary: 'Reset password',
      description:
        '<p>Reset password </p>\n<p>An email with an embedded link will be sent to the receipient of the email address </p>\n<p>The link will contain a token to be used for resetting the password </p>\n',
      operationId: 'resetPassword',
    },
  })
  .get('/v1/paymentChannelRules', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PaymentChannelRulesResponse', 401: 'InlineResponse401' },
    detail: {
      tags: ['Countries'],
      summary: 'List Payment Channel Country Rules',
      description: 'List the country specific payment channel rules.',
      operationId: 'listPaymentChannelRulesV1',
    },
  })
  .get('/v1/paymentaudit/fundings', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getFundingsV1Query,
    response: {
      200: 'GetFundingsResponse',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payment Audit Service (Deprecated)'],
      summary: 'V1 Get Fundings for Payor',
      description: 'Deprecated (use /v4/paymentaudit/fundings)',
      operationId: 'getFundingsV1',
    },
  })
  .get('/v1/paymentaudit/payoutStatistics', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getPayoutStatsV1Query,
    response: {
      200: 'GetPayoutStatistics',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payment Audit Service (Deprecated)'],
      summary: 'V1 Get Payout Statistics',
      description: 'Deprecated (Use /v4/paymentaudit/payoutStatistics)',
      operationId: 'getPayoutStatsV1',
    },
  })
  .post('/v1/payments/:paymentId/withdraw', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.withdrawPaymentParams,
    body: 'WithdrawPaymentRequest',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payouts'],
      summary: 'Withdraw a Payment',
      description:
        "<p>withdraw a payment </p>\n<p>There are a variety of reasons why this can fail</p>\n<ul>\n    <li>the payment must be in a state of 'accepted' or 'unfunded'</li>\n    <li>the payout must not be in a state of 'instructed'</li>\n</ul>\n",
      operationId: 'withdrawPayment',
    },
  })
  .get('/v1/payorLinks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.payorLinksV1Query,
    response: {
      200: 'PayorLinksResponse',
      400: 'InlineResponse400',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payor Hierarchy'],
      summary: 'List Payor Links',
      description:
        '<p>If the payor is set up as part of a hierarchy you can use this API to traverse the hierarchy</p>\n',
      operationId: 'payorLinksV1',
    },
  })
  .post('/v1/payorLinks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePayorLinkRequest',
    response: {
      201: t.Void(),
      400: 'InlineResponse400',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payors Private'],
      summary: 'Create a Payor Link',
      description: 'This endpoint allows you to create a payor link.',
      operationId: 'createPayorLinks',
      security: [{ oAuthVeloBackOffice: [] }],
    },
  })
  .get('/v1/payors/:payorId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPayorByIdV1Params,
    response: { 200: 'PayorV1', 403: 'InlineResponse403', 404: 'ErrorResponse' },
    detail: {
      tags: ['Payors'],
      summary: 'Get Payor',
      description: '<p>Get a Single Payor by Id.</p>\n<p>deprecated since v2.10 - Use /v2/payors\n',
      operationId: 'getPayorByIdV1',
    },
  })
  .post('/v1/payors/:payorId/applications', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.payorCreateApplicationV1Params,
    body: 'PayorCreateApplicationRequest',
    response: {
      201: t.Void(),
      400: 'InlineResponse400',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
      409: 'InlineResponse409',
    },
    detail: {
      tags: ['Payors'],
      summary: 'Create Application',
      description:
        '<p>Create an application for the given Payor ID.</p>\n<p>Applications provide a means to group your API Keys</p>\n<p>For example you might have an SAP application that you wish to integrate with Velo</p>\n<p>You can create an application and then create one or more API keys for the application</p>\n',
      operationId: 'payorCreateApplicationV1',
    },
  })
  .post('/v1/payors/:payorId/applications/:applicationId/keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.payorCreateApiKeyV1Params,
    body: 'PayorCreateApiKeyRequest',
    response: {
      200: 'PayorCreateApiKeyResponse',
      400: 'InlineResponse400',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payors'],
      summary: 'Create API Key',
      description:
        '<p>Create an an API key for the given payor Id and application Id</p>\n<p>You can create multiple API Keys for a given application</p>\n<p>API Keys are programmatic users for integrating your application with the Velo platform</p>\n',
      operationId: 'payorCreateApiKeyV1',
    },
  })
  .get('/v1/payors/:payorId/branding', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.payorGetBrandingParams,
    response: {
      200: 'PayorBrandingResponse',
      400: 'InlineResponse400',
      403: 'InlineResponse403',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['Payors'],
      summary: 'Get Branding',
      description: 'Get the payor branding details.',
      operationId: 'payorGetBranding',
    },
  })
  .post('/v1/payors/:payorId/branding/logos', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.payorAddPayorLogoV1Params,
    body: V1Model.payorAddPayorLogoV1Body,
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Payors'],
      summary: 'Add Logo',
      description:
        '<p>Add Payor Logo</p>\n<p>Logo file is used in your branding and emails sent to payees</p>\n',
      operationId: 'payorAddPayorLogoV1',
    },
  })
  .post('/v1/payors/:payorId/reminderEmailsUpdate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.payorEmailOptOutParams,
    body: 'PayorEmailOptOutRequest',
    response: {
      202: t.Void(),
      400: 'InlineResponse400',
      403: 'InlineResponse403',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['Payors'],
      summary: 'Reminder Email Opt-Out',
      description:
        'Update the emailRemindersOptOut field for a Payor. This API can be used to opt out\nor opt into Payor Reminder emails. These emails are typically around payee events\nsuch as payees registering and onboarding.\n',
      operationId: 'payorEmailOptOut',
    },
  })
  .post('/v1/sourceAccounts/:sourceAccountId/notifications', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.setNotificationsRequestParams,
    body: 'SetNotificationsRequest',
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
        '<p>Set notifications for a given source account</p>\n<p>deprecated since 2.34 (use v3 version)</p>\n',
      operationId: 'setNotificationsRequest',
    },
  })
  .get('/v1/supportedCountries', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SupportedCountriesResponse' },
    detail: {
      tags: ['Countries'],
      summary: 'List Supported Countries',
      description:
        '<p>List the supported countries.</p>\n<p>This version will be retired in March 2020. Use /v2/supportedCountries</p>\n',
      operationId: 'listSupportedCountriesV1',
    },
  })
  .post('/v1/validate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.validateAccessTokenHeaders,
    body: 'AccessTokenValidationRequest',
    response: { 200: 'AccessTokenResponse', 401: 'InlineResponse401', 403: 'InlineResponse403' },
    detail: {
      tags: ['Login'],
      summary: 'validate',
      description:
        '<p>The second part of login involves validating using an MFA device</p>\n<p>An access token with PRE_AUTH authorities is required</p>\n',
      operationId: 'validateAccessToken',
    },
  })
  .get('/v1/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listWebhooksV1Query,
    response: {
      200: 'WebhooksResponse',
      400: t.Void(),
      401: 'InlineResponse401',
      403: 'InlineResponse403',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'List the details about the webhooks for the given payor.',
      description: 'List the details about the webhooks for the given payor.',
      operationId: 'listWebhooksV1',
    },
  })
  .post('/v1/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateWebhookRequest',
    response: {
      201: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create Webhook',
      description: 'Create Webhook',
      operationId: 'createWebhookV1',
    },
  })
  .get('/v1/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWebhookV1Params,
    response: {
      200: 'WebhookResponse',
      400: t.Void(),
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get details about the given webhook.',
      description: 'Get details about the given webhook.',
      operationId: 'getWebhookV1',
    },
  })
  .post('/v1/webhooks/:webhookId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateWebhookV1Params,
    body: 'UpdateWebhookRequest',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update Webhook',
      description: 'Update Webhook',
      operationId: 'updateWebhookV1',
    },
  })
  .post('/v1/webhooks/:webhookId/ping', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.pingWebhookV1Params,
    response: {
      202: 'PingResponse',
      400: t.Void(),
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: { tags: ['Webhooks'], operationId: 'pingWebhookV1' },
  })
