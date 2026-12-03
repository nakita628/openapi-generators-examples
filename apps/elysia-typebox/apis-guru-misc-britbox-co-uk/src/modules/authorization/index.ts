import { Elysia, t } from 'elysia'
import {
  AccessTokenSchema,
  AccountTokenByCodeRequestSchema,
  AccountTokenRequestSchema,
  DeviceAuthorizationCodeSchema,
  DeviceRegistrationRequestSchema,
  ProfileTokenRequestSchema,
  ServiceErrorSchema,
  SingleSignOnRequestSchema,
  TokenRefreshRequestSchema,
} from '../../components/schemas'
import { AuthorizationModel } from './model'

export const authorization = new Elysia()
  .model({
    AccessToken: AccessTokenSchema,
    AccountTokenByCodeRequest: AccountTokenByCodeRequestSchema,
    AccountTokenRequest: AccountTokenRequestSchema,
    DeviceAuthorizationCode: DeviceAuthorizationCodeSchema,
    DeviceRegistrationRequest: DeviceRegistrationRequestSchema,
    ProfileTokenRequest: ProfileTokenRequestSchema,
    ServiceError: ServiceErrorSchema,
    SingleSignOnRequest: SingleSignOnRequestSchema,
    TokenRefreshRequest: TokenRefreshRequestSchema,
  })
  .post('/authorization', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AuthorizationModel.getAccountTokenQuery,
    body: 'AccountTokenRequest',
    response: {
      200: AuthorizationModel.getAccountTokenResponse200,
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['authorization'],
      description:
        'Request one or more `Account` level authorization tokens each with a chosen scope.\n\nTokens are used to access restricted service endpoints. These restricted endpoints\nwill require a specific token type (e.g Account) with a specific scope (e.g. Catalog)\nbefore access is granted.\n\nFor convenience, where a Profile level token with the same scope exists it will also be returned.\n\nAuthorization with pin is not supported on this endpoint anymore. Use `/itv/pinauthorization`\nendpoint instead.\n',
      operationId: 'getAccountToken',
    },
  })
  .delete('/authorization', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthorizationModel.signOutQuery,
    response: {
      204: t.Void(),
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['authorization'],
      description:
        'When a user signs out of an application we need to clear some\nbasic cookies we assigned them during token authorization.\n',
      operationId: 'signOut',
    },
  })
  .post('/authorization/device', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AuthorizationModel.getAccountTokenByCodeQuery,
    body: 'AccountTokenByCodeRequest',
    response: {
      200: AuthorizationModel.getAccountTokenByCodeResponse200,
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['authorization'],
      description:
        'Get Catalog tokens for an account using a device authorization code.\nWhere a Profile level token of Catalog scope exists it will also be returned.\n\nThis is the final step in the process of authorizing a device by pin code.\n\nFirstly the device must request a generated authorization code via the\n`/authorization/device/code` endpoint.\n\nThe code is subsequently used to authorize the device to sign in to a given\naccount via the `/account/devices/authorization` endpoint. Typically this\nwill be from a page presented in the web app under the account section.\n\nOnce authorized, this endpoint will allow the device to sign in without\nneeding to provide the credentials of the user.\n',
      operationId: 'getAccountTokenByCode',
    },
  })
  .post('/authorization/device/code', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AuthorizationModel.generateDeviceAuthorizationCodeQuery,
    body: 'DeviceRegistrationRequest',
    response: {
      200: 'DeviceAuthorizationCode',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['authorization'],
      description:
        'Get a generated device authorization code.\n\nThis is the first step in the process of authorizing a device by pin code.\nThe device will make a request to this endpoint providing a unique identifier\nfor the device such as a serial number. This endpoint will then return a\ngenerated code which is tied to the given device.\n\nThe code may subsequently be used to authorize the device to sign in to an\naccount via the `/account/devices/authorization` endpoint. Typically this\nwill be from a page presented in the web app under the account section.\n\nOnce authorized, the device will then be able to sign in to that account\nvia the `/authorization/device` endpoint, without needing to provide the \ncredentials of the user.\n',
      operationId: 'generateDeviceAuthorizationCode',
    },
  })
  .post('/authorization/profile', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AuthorizationModel.getProfileTokenQuery,
    body: 'ProfileTokenRequest',
    response: {
      200: AuthorizationModel.getProfileTokenResponse200,
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['authorization'],
      description:
        'Request one or more `Profile` level authorization tokens each with a chosen scope.\n\nTokens are used to access restricted service endpoints. These restriced endpoints\nwill require a specific token type (e.g Profile) with a specific scope (e.g. Catalog)\nbefore access is granted.\n',
      operationId: 'getProfileToken',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/authorization/refresh', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AuthorizationModel.refreshTokenQuery,
    body: 'TokenRefreshRequest',
    response: {
      200: 'AccessToken',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['authorization'],
      description:
        'Refresh an account or profile level authorization token which is marked as refreshable.',
      operationId: 'refreshToken',
    },
  })
  .post('/authorization/sso', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AuthorizationModel.singleSignOnQuery,
    body: 'SingleSignOnRequest',
    response: {
      200: AuthorizationModel.singleSignOnResponse200,
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['authorization'],
      description: 'Exchange a third party single-sign-on token for our own authorization tokens.',
      operationId: 'singleSignOn',
    },
  })
