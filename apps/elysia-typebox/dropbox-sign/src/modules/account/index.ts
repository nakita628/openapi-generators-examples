import { Elysia } from 'elysia'
import {
  AccountCreateRequestSchema,
  AccountCreateResponseSchema,
  AccountGetResponseSchema,
  AccountResponseSchema,
  AccountResponseQuotasSchema,
  AccountResponseSettingsSchema,
  AccountResponseUsageSchema,
  AccountSettingsResponseSchema,
  AccountSettingsResponseSettingsSchema,
  AccountSettingsUpdateRequestSchema,
  AccountUpdateRequestSchema,
  AccountVerifyRequestSchema,
  AccountVerifyResponseSchema,
  AccountVerifyResponseAccountSchema,
  DateFormatSchema,
  ErrorResponseSchema,
  ErrorResponseErrorSchema,
  OAuthTokenResponseSchema,
  RequiredSignatureTypeSchema,
  SettingLockResponseSchema,
  SettingResponseSchema,
  TeamSettingLockSchema,
  WarningResponseSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    AccountCreateRequest: AccountCreateRequestSchema,
    AccountCreateResponse: AccountCreateResponseSchema,
    AccountGetResponse: AccountGetResponseSchema,
    AccountResponse: AccountResponseSchema,
    AccountResponseQuotas: AccountResponseQuotasSchema,
    AccountResponseSettings: AccountResponseSettingsSchema,
    AccountResponseUsage: AccountResponseUsageSchema,
    AccountSettingsResponse: AccountSettingsResponseSchema,
    AccountSettingsResponseSettings: AccountSettingsResponseSettingsSchema,
    AccountSettingsUpdateRequest: AccountSettingsUpdateRequestSchema,
    AccountUpdateRequest: AccountUpdateRequestSchema,
    AccountVerifyRequest: AccountVerifyRequestSchema,
    AccountVerifyResponse: AccountVerifyResponseSchema,
    AccountVerifyResponseAccount: AccountVerifyResponseAccountSchema,
    DateFormat: DateFormatSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseError: ErrorResponseErrorSchema,
    OAuthTokenResponse: OAuthTokenResponseSchema,
    RequiredSignatureType: RequiredSignatureTypeSchema,
    SettingLockResponse: SettingLockResponseSchema,
    SettingResponse: SettingResponseSchema,
    TeamSettingLock: TeamSettingLockSchema,
    WarningResponse: WarningResponseSchema,
  })
  .post('/account/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountCreateRequest',
    response: { 200: 'AccountCreateResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Create Account',
      description:
        'Creates a new Dropbox Sign Account that is associated with the specified `email_address`.',
      operationId: 'accountCreate',
      security: [{ api_key: [] }, { oauth2: ['account_access'] }],
    },
  })
  .get('/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.accountGetQuery,
    response: { 200: 'AccountGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Get Account',
      description: 'Returns the properties and settings of your Account.',
      operationId: 'accountGet',
      security: [{ api_key: [] }, { oauth2: ['account_access', 'basic_account_info'] }],
    },
  })
  .put('/account', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountUpdateRequest',
    response: { 200: 'AccountGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Update Account',
      description:
        'Updates the properties and settings of your Account. Currently only allows for updates to the [Callback URL](/api/reference/tag/Callbacks-and-Events) and locale.',
      operationId: 'accountUpdate',
      security: [{ api_key: [] }, { oauth2: ['account_access'] }],
    },
  })
  .get('/account/settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.accountSettingsGetQuery,
    response: { 200: 'AccountSettingsResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Get account settings',
      description:
        'account_id is an optional query parameter and defaults to the authenticated account. A team admin can specify another account on a team they administer.',
      operationId: 'accountSettingsGet',
      security: [{ api_key: [] }, { oauth2: ['account_access'] }],
    },
  })
  .post('/account/settings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountModel.accountSettingsUpdateQuery,
    body: 'AccountSettingsUpdateRequest',
    response: { 200: 'AccountSettingsResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Modify account settings',
      description:
        'account_id is an optional query parameter and defaults to the authenticated account. A team admin can specify another account on a team they administer.',
      operationId: 'accountSettingsUpdate',
      security: [{ api_key: [] }, { oauth2: ['account_access'] }],
    },
  })
  .post('/account/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountVerifyRequest',
    response: { 200: 'AccountVerifyResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Verify Account',
      description: 'Verifies whether an Dropbox Sign Account exists for the given email address.',
      operationId: 'accountVerify',
      security: [{ api_key: [] }, { oauth2: ['account_access'] }],
    },
  })
