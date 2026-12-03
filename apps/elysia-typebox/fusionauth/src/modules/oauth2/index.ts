import { Elysia, t } from 'elysia'
import {
  AccessTokenSchema,
  AuthenticatorConfigurationSchema,
  DeviceApprovalResponseSchema,
  DeviceInfoSchema,
  DeviceResponseSchema,
  ErrorSchema,
  ErrorsSchema,
  IdentityProviderLinkSchema,
  IdentityProviderTypeSchema,
  IntrospectResponseSchema,
  OAuthErrorSchema,
  OAuthErrorReasonSchema,
  OAuthErrorTypeSchema,
  TOTPAlgorithmSchema,
  TokenTypeSchema,
  TwoFactorMethodSchema,
  UserinfoResponseSchema,
  ZonedDateTimeSchema,
} from '../../components/schemas'
import { Oauth2Model } from './model'

export const oauth2 = new Elysia()
  .model({
    AccessToken: AccessTokenSchema,
    AuthenticatorConfiguration: AuthenticatorConfigurationSchema,
    DeviceApprovalResponse: DeviceApprovalResponseSchema,
    DeviceInfo: DeviceInfoSchema,
    DeviceResponse: DeviceResponseSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    IdentityProviderLink: IdentityProviderLinkSchema,
    IdentityProviderType: IdentityProviderTypeSchema,
    IntrospectResponse: IntrospectResponseSchema,
    OAuthError: OAuthErrorSchema,
    OAuthErrorReason: OAuthErrorReasonSchema,
    OAuthErrorType: OAuthErrorTypeSchema,
    TOTPAlgorithm: TOTPAlgorithmSchema,
    TokenType: TokenTypeSchema,
    TwoFactorMethod: TwoFactorMethodSchema,
    UserinfoResponse: UserinfoResponseSchema,
    ZonedDateTime: ZonedDateTimeSchema,
  })
  .post('/oauth2/device/approve', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.createDeviceApproveBody,
    response: { 200: 'DeviceApprovalResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Approve a device grant. OR Approve a device grant.',
      operationId: 'createDeviceApprove',
    },
  })
  .post('/oauth2/device/user-code', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieve a user_code that is part of an in-progress Device Authorization Grant.  This API is useful if you want to build your own login workflow to complete a device grant. OR Retrieve a user_code that is part of an in-progress Device Authorization Grant.  This API is useful if you want to build your own login workflow to complete a device grant.  This request will require an API key.',
      operationId: 'createDeviceUserCode',
    },
  })
  .get('/oauth2/device/validate', ({ query }) => { throw new Error('Not implemented') }, {
    query: Oauth2Model.retrieveDeviceValidateQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description:
        'Validates the end-user provided user_code from the user-interaction of the Device Authorization Grant. If you build your own activation form you should validate the user provided code prior to beginning the Authorization grant. OR Validates the end-user provided user_code from the user-interaction of the Device Authorization Grant. If you build your own activation form you should validate the user provided code prior to beginning the Authorization grant.',
      operationId: 'retrieveDeviceValidate',
    },
  })
  .post('/oauth2/device_authorize', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.createDevice_authorizeBody,
    response: { 200: 'DeviceResponse', default: 'OAuthError' },
    detail: {
      tags: [],
      description:
        'Start the Device Authorization flow using a request body OR Start the Device Authorization flow using form-encoded parameters',
      operationId: 'createDevice_authorize',
    },
  })
  .post('/oauth2/introspect', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.createIntrospectBody,
    response: { 200: 'IntrospectResponse', default: 'OAuthError' },
    detail: {
      tags: [],
      description:
        'Inspect an access token issued as the result of the Client Credentials Grant. OR Inspect an access token issued as the result of the Client Credentials Grant. OR Inspect an access token issued as the result of the User based grant such as the Authorization Code Grant, Implicit Grant, the User Credentials Grant or the Refresh Grant. OR Inspect an access token issued as the result of the User based grant such as the Authorization Code Grant, Implicit Grant, the User Credentials Grant or the Refresh Grant.',
      operationId: 'createIntrospect',
    },
  })
  .post('/oauth2/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.createTokenBody,
    response: { 200: 'AccessToken', default: 'OAuthError' },
    detail: {
      tags: [],
      description:
        'Exchange User Credentials for a Token. If you will be using the Resource Owner Password Credential Grant, you will make a request to the Token endpoint to exchange the user’s email and password for an access token. OR Exchange User Credentials for a Token. If you will be using the Resource Owner Password Credential Grant, you will make a request to the Token endpoint to exchange the user’s email and password for an access token. OR Exchange a Refresh Token for an Access Token. If you will be using the Refresh Token Grant, you will make a request to the Token endpoint to exchange the user’s refresh token for an access token. OR Exchange a Refresh Token for an Access Token. If you will be using the Refresh Token Grant, you will make a request to the Token endpoint to exchange the user’s refresh token for an access token. OR Exchanges an OAuth authorization code for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint for an access token. OR Exchanges an OAuth authorization code and code_verifier for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint and a code_verifier for an access token. OR Exchanges an OAuth authorization code and code_verifier for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint and a code_verifier for an access token. OR Exchanges an OAuth authorization code for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint for an access token. OR Make a Client Credentials grant request to obtain an access token. OR Make a Client Credentials grant request to obtain an access token.',
      operationId: 'createToken',
    },
  })
  .get('/oauth2/userinfo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserinfoResponse', default: 'OAuthError' },
    detail: {
      tags: [],
      description:
        'Call the UserInfo endpoint to retrieve User Claims from the access token issued by FusionAuth.',
      operationId: 'retrieveUserInfoFromAccessTokenWithId',
      security: [{ BearerAuth: [] }],
    },
  })
