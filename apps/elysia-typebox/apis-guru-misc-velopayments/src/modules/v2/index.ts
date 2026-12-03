import { Elysia, t } from 'elysia'
import {
  AutoTopUpConfigV2Schema,
  CreateFundingAccountRequestV2Schema,
  ErrorSchema,
  ErrorDataSchema,
  ErrorResponseSchema,
  FundingAccountResponseV2Schema,
  FundingRequestV2Schema,
  InviteUserRequestSchema,
  IsoCurrencySchema,
  ListFundingAccountsResponseV2Schema,
  ListFundingAccountsResponseV2LinksSchema,
  ListFundingAccountsResponseV2PageSchema,
  ListSourceAccountResponseV2Schema,
  ListSourceAccountResponseV2LinksSchema,
  LocalisationDetailsSchema,
  MFATypeSchema,
  NotificationsV2Schema,
  PagedUserResponseSchema,
  PagedUserResponseLinksSchema,
  PagedUserResponsePageSchema,
  PasswordRequestSchema,
  PayeeUserSelfUpdateRequestSchema,
  PayorAddressV2Schema,
  PayorV2Schema,
  RegionV2Schema,
  RegisterSmsRequestSchema,
  ResendTokenRequestSchema,
  RoleSchema,
  RoleUpdateRequestSchema,
  SelfMFATypeUnregisterRequestSchema,
  SelfUpdatePasswordRequestSchema,
  SourceAccountResponseV2Schema,
  SupportedCountriesResponseV2Schema,
  SupportedCountryV2Schema,
  SupportedCurrencyResponseV2Schema,
  SupportedCurrencyV2Schema,
  TransferRequestV2Schema,
  TransmissionTypes2Schema,
  UnregisterMFARequestSchema,
  UserDetailsUpdateRequestSchema,
  UserResponseSchema,
  ValidatePasswordResponseSchema,
  InlineResponse400Schema,
  InlineResponse401Schema,
  InlineResponse403Schema,
  InlineResponse404Schema,
  InlineResponse409Schema,
  InlineResponse412Schema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AutoTopUpConfigV2: AutoTopUpConfigV2Schema,
    CreateFundingAccountRequestV2: CreateFundingAccountRequestV2Schema,
    Error: ErrorSchema,
    ErrorData: ErrorDataSchema,
    ErrorResponse: ErrorResponseSchema,
    FundingAccountResponseV2: FundingAccountResponseV2Schema,
    FundingRequestV2: FundingRequestV2Schema,
    InviteUserRequest: InviteUserRequestSchema,
    IsoCurrency: IsoCurrencySchema,
    ListFundingAccountsResponseV2: ListFundingAccountsResponseV2Schema,
    ListFundingAccountsResponseV2Links: ListFundingAccountsResponseV2LinksSchema,
    ListFundingAccountsResponseV2Page: ListFundingAccountsResponseV2PageSchema,
    ListSourceAccountResponseV2: ListSourceAccountResponseV2Schema,
    ListSourceAccountResponseV2Links: ListSourceAccountResponseV2LinksSchema,
    LocalisationDetails: LocalisationDetailsSchema,
    MFAType: MFATypeSchema,
    NotificationsV2: NotificationsV2Schema,
    PagedUserResponse: PagedUserResponseSchema,
    PagedUserResponseLinks: PagedUserResponseLinksSchema,
    PagedUserResponsePage: PagedUserResponsePageSchema,
    PasswordRequest: PasswordRequestSchema,
    PayeeUserSelfUpdateRequest: PayeeUserSelfUpdateRequestSchema,
    PayorAddressV2: PayorAddressV2Schema,
    PayorV2: PayorV2Schema,
    RegionV2: RegionV2Schema,
    RegisterSmsRequest: RegisterSmsRequestSchema,
    ResendTokenRequest: ResendTokenRequestSchema,
    Role: RoleSchema,
    RoleUpdateRequest: RoleUpdateRequestSchema,
    SelfMFATypeUnregisterRequest: SelfMFATypeUnregisterRequestSchema,
    SelfUpdatePasswordRequest: SelfUpdatePasswordRequestSchema,
    SourceAccountResponseV2: SourceAccountResponseV2Schema,
    SupportedCountriesResponseV2: SupportedCountriesResponseV2Schema,
    SupportedCountryV2: SupportedCountryV2Schema,
    SupportedCurrencyResponseV2: SupportedCurrencyResponseV2Schema,
    SupportedCurrencyV2: SupportedCurrencyV2Schema,
    TransferRequestV2: TransferRequestV2Schema,
    TransmissionTypes2: TransmissionTypes2Schema,
    UnregisterMFARequest: UnregisterMFARequestSchema,
    UserDetailsUpdateRequest: UserDetailsUpdateRequestSchema,
    UserResponse: UserResponseSchema,
    ValidatePasswordResponse: ValidatePasswordResponseSchema,
    InlineResponse400: InlineResponse400Schema,
    InlineResponse401: InlineResponse401Schema,
    InlineResponse403: InlineResponse403Schema,
    InlineResponse404: InlineResponse404Schema,
    InlineResponse409: InlineResponse409Schema,
    InlineResponse412: InlineResponse412Schema,
  })
  .get('/v2/currencies', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SupportedCurrencyResponseV2' },
    detail: {
      tags: ['Currencies'],
      summary: 'List Supported Currencies',
      description: 'List the supported currencies.',
      operationId: 'listSupportedCurrenciesV2',
    },
  })
  .get('/v2/fundingAccounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getFundingAccountsV2Query,
    response: {
      200: 'ListFundingAccountsResponseV2',
      400: 'InlineResponse400',
      403: 'InlineResponse403',
    },
    detail: {
      tags: ['Funding'],
      summary: 'Get Funding Accounts',
      description: 'Get the funding accounts.',
      operationId: 'getFundingAccountsV2',
    },
  })
  .post('/v2/fundingAccounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateFundingAccountRequestV2',
    response: {
      202: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
    },
    detail: {
      tags: ['Funding Manager Private'],
      summary: 'Create Funding Account',
      description: 'Create Funding Account',
      operationId: 'createFundingAccountV2',
    },
  })
  .get('/v2/fundingAccounts/:fundingAccountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFundingAccountV2Params,
    query: V2Model.getFundingAccountV2Query,
    response: {
      200: 'FundingAccountResponseV2',
      400: t.Void(),
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Funding'],
      summary: 'Get Funding Account',
      description: 'Get Funding Account by ID',
      operationId: 'getFundingAccountV2',
    },
  })
  .get('/v2/payors/:payorId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getPayorByIdV2Params,
    response: {
      200: 'PayorV2',
      400: 'InlineResponse400',
      403: 'InlineResponse403',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['Payors'],
      summary: 'Get Payor',
      description: 'Get a Single Payor by Id.\n',
      operationId: 'getPayorByIdV2',
    },
  })
  .get('/v2/sourceAccounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getSourceAccountsV2Query,
    response: {
      200: 'ListSourceAccountResponseV2',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Source Accounts'],
      summary: 'Get list of source accounts',
      description: 'List source accounts.',
      operationId: 'getSourceAccountsV2',
    },
  })
  .get('/v2/sourceAccounts/:sourceAccountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getSourceAccountV2Params,
    response: {
      200: 'SourceAccountResponseV2',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Source Accounts'],
      summary: 'Get Source Account',
      description: 'Get details about given source account.',
      operationId: 'getSourceAccountV2',
    },
  })
  .post('/v2/sourceAccounts/:sourceAccountId/fundingRequest', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createFundingRequestV2Params,
    body: 'FundingRequestV2',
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
        'Instruct a funding request to transfer funds from the payor’s funding bank to the payor’s balance held within Velo  (202 - accepted, 400 - invalid request body, 404 - source account not found).',
      operationId: 'createFundingRequestV2',
    },
  })
  .post('/v2/sourceAccounts/:sourceAccountId/transfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.transferFundsV2Params,
    body: 'TransferRequestV2',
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
      operationId: 'transferFundsV2',
    },
  })
  .get('/v2/supportedCountries', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SupportedCountriesResponseV2' },
    detail: {
      tags: ['Countries'],
      summary: 'List Supported Countries',
      description: 'List the supported countries.',
      operationId: 'listSupportedCountriesV2',
    },
  })
  .get('/v2/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listUsersQuery,
    response: {
      200: 'PagedUserResponse',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
    },
    detail: {
      tags: ['Users'],
      summary: 'List Users',
      description: 'Get a paginated response listing the Users',
      operationId: 'listUsers',
    },
  })
  .post('/v2/users/invite', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InviteUserRequest',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      409: 'InlineResponse409',
      412: 'InlineResponse412',
    },
    detail: {
      tags: ['Users'],
      summary: 'Invite a User',
      description: 'Create a User and invite them to the system\n',
      operationId: 'inviteUser',
    },
  })
  .post('/v2/users/registration/sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegisterSmsRequest',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
    },
    detail: {
      tags: ['Users'],
      summary: 'Register SMS Number',
      description:
        "<p>Register an Sms number and send an OTP to it </p>\n<p>Used for manual verification of a user </p>\n<p>The backoffice user initiates the request to send the OTP to the user's sms </p>\n<p>The user then reads back the OTP which the backoffice user enters in the verifactionCode property for requests that require it</p>\n",
      operationId: 'registerSms',
    },
  })
  .get('/v2/users/self', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserResponse', 401: 'InlineResponse401', 403: 'InlineResponse403' },
    detail: {
      tags: ['Users'],
      summary: 'Get Self',
      description: "Get the user's details\n",
      operationId: 'getSelf',
    },
  })
  .post('/v2/users/self/mfa/unregister', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.unregisterMFAForSelfHeaders,
    body: 'SelfMFATypeUnregisterRequest',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
    },
    detail: {
      tags: ['Users'],
      summary: 'Unregister MFA for Self',
      description:
        '<p>Unregister the MFA device for the user </p>\n<p>If the user does not require further verification then a register new MFA device token will be sent to them via their email address</p>\n',
      operationId: 'unregisterMFAForSelf',
    },
  })
  .post('/v2/users/self/password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SelfUpdatePasswordRequest',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
    },
    detail: {
      tags: ['Users'],
      summary: 'Update Password for self',
      description: 'Update password for self\n',
      operationId: 'updatePasswordSelf',
    },
  })
  .post('/v2/users/self/password/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordRequest',
    response: {
      200: 'ValidatePasswordResponse',
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
    },
    detail: {
      tags: ['Users'],
      summary: 'Validate the proposed password',
      description: 'validate the password and return a score\n',
      operationId: 'validatePasswordSelf',
    },
  })
  .post('/v2/users/self/userDetailsUpdate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PayeeUserSelfUpdateRequest',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      409: 'InlineResponse409',
    },
    detail: {
      tags: ['Users'],
      summary: 'Update User Details for self',
      description:
        '<p>Update the profile details for the given user</p>\n<p>Only Payee user types are supported</p>\n',
      operationId: 'userDetailsUpdateForSelf',
    },
  })
  .get('/v2/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getUserByIdV2Params,
    response: {
      200: 'UserResponse',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Users'],
      summary: 'Get User',
      description: 'Get a Single User by Id.\n',
      operationId: 'getUserByIdV2',
    },
  })
  .delete('/v2/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteUserByIdV2Params,
    response: {
      204: t.Void(),
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete a User',
      description: 'Delete User by Id.\n',
      operationId: 'deleteUserByIdV2',
    },
  })
  .post('/v2/users/:userId/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.disableUserV2Params,
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Users'],
      summary: 'Disable a User',
      description:
        '<p>If a user is enabled this endpoint will disable them </p>\n<p>The invoker must have the appropriate permission </p>\n<p>A user cannot disable themself </p>\n<p>When a user is disabled any active access tokens will be revoked and the user will not be able to log in</p>\n',
      operationId: 'disableUserV2',
    },
  })
  .post('/v2/users/:userId/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.enableUserV2Params,
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Users'],
      summary: 'Enable a User',
      description:
        '<p>If a user has been disabled this endpoints will enable them </p>\n<p>The invoker must have the appropriate permission </p>\n<p>A user cannot enable themself </p>\n<p>If the user is a payor user and the payor is disabled this operation is not allowed</p>\n<p>If enabling a payor user would breach the limit for master admin payor users the request will be rejected </p>\n',
      operationId: 'enableUserV2',
    },
  })
  .post('/v2/users/:userId/mfa/unregister', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.unregisterMFAParams,
    body: 'UnregisterMFARequest',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Users'],
      summary: 'Unregister MFA for the user',
      description:
        '<p>Unregister the MFA device for the user </p>\n<p>If the user does not require further verification then a register new MFA device token will be sent to them via their email address</p>\n',
      operationId: 'unregisterMFA',
    },
  })
  .post('/v2/users/:userId/roleUpdate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.roleUpdateParams,
    body: 'RoleUpdateRequest',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Users'],
      summary: 'Update User Role',
      description: "<p>Update the user's Role</p>\n",
      operationId: 'roleUpdate',
    },
  })
  .post('/v2/users/:userId/tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.resendTokenParams,
    body: 'ResendTokenRequest',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
    },
    detail: {
      tags: ['Tokens', 'Users'],
      summary: 'Resend a token',
      description:
        '<p>Resend the specified token </p>\n<p>The token to resend must already exist for the user </p>\n<p>It will be revoked and a new one issued</p>\n',
      operationId: 'resendToken',
    },
  })
  .post('/v2/users/:userId/unlock', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.unlockUserV2Params,
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
    },
    detail: {
      tags: ['Users'],
      summary: 'Unlock a User',
      description: 'If a user is locked this endpoint will unlock them\n',
      operationId: 'unlockUserV2',
    },
  })
  .post('/v2/users/:userId/userDetailsUpdate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.userDetailsUpdateParams,
    body: 'UserDetailsUpdateRequest',
    response: {
      204: t.Void(),
      400: 'InlineResponse400',
      401: 'InlineResponse401',
      403: 'InlineResponse403',
      404: 'InlineResponse404',
      409: 'InlineResponse409',
    },
    detail: {
      tags: ['Users'],
      summary: 'Update User Details',
      description:
        '<p>Update the profile details for the given user</p>\n<p>When updating Payor users with the role of payor.master_admin a verificationCode is required</p>\n',
      operationId: 'userDetailsUpdate',
    },
  })
