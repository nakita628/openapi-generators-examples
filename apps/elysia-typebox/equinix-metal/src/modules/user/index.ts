import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  AuthTokenSchema,
  AuthTokenInputSchema,
  AuthTokenListSchema,
  AuthTokenProjectSchema,
  AuthTokenUserSchema,
  CoordinatesSchema,
  ErrorSchema,
  HrefSchema,
  OrganizationSchema,
  ProjectSchema,
  ProjectTypeSchema,
  RecoveryCodeListSchema,
  UserSchema,
  UserUpdateInputSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    Address: AddressSchema,
    AuthToken: AuthTokenSchema,
    AuthTokenInput: AuthTokenInputSchema,
    AuthTokenList: AuthTokenListSchema,
    AuthTokenProject: AuthTokenProjectSchema,
    AuthTokenUser: AuthTokenUserSchema,
    Coordinates: CoordinatesSchema,
    Error: ErrorSchema,
    Href: HrefSchema,
    Organization: OrganizationSchema,
    Project: ProjectSchema,
    ProjectType: ProjectTypeSchema,
    RecoveryCodeList: RecoveryCodeListSchema,
    User: UserSchema,
    UserUpdateInput: UserUpdateInputSchema,
  })
  .get('/user', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.findCurrentUserQuery,
    response: { 200: 'User', 401: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve the current user',
      description: 'Returns the user object for the currently logged-in user.',
      operationId: 'findCurrentUser',
    },
  })
  .put('/user', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UserModel.updateCurrentUserQuery,
    body: 'UserUpdateInput',
    response: { 200: 'User', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Update the current user',
      description: 'Updates the currently logged-in user.',
      operationId: 'updateCurrentUser',
    },
  })
  .get('/user/api-keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.findAPIKeysQuery,
    response: { 200: 'AuthTokenList', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Authentication'],
      summary: 'Retrieve all user API keys',
      description: 'Returns all API keys for the current user.',
      operationId: 'findAPIKeys',
    },
  })
  .post('/user/api-keys', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UserModel.createAPIKeyQuery,
    body: 'AuthTokenInput',
    response: { 201: 'AuthToken', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Authentication'],
      summary: 'Create an API key',
      description: 'Creates a API key for the current user.',
      operationId: 'createAPIKey',
    },
  })
  .delete('/user/api-keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserAPIKeyParams,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Authentication'],
      summary: 'Delete the API key',
      description: 'Deletes the current user API key.',
      operationId: 'deleteUserAPIKey',
    },
  })
  .post('/user/otp/app', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: 'Error' },
    detail: {
      tags: ['TwoFactorAuth'],
      summary: 'Enable two factor auth using app',
      description: 'Enables two factor authentication using authenticator app.',
      operationId: 'enableTfaApp',
    },
  })
  .delete('/user/otp/app', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['TwoFactorAuth'],
      summary: 'Disable two factor authentication',
      description: 'Disables two factor authentication.',
      operationId: 'disableTfaApp',
    },
  })
  .get('/user/otp/recovery-codes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RecoveryCodeList', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['OTPs'],
      summary: 'Retrieve my recovery codes',
      description: 'Returns my recovery codes.',
      operationId: 'findRecoveryCodes',
    },
  })
  .post('/user/otp/recovery-codes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RecoveryCodeList', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['OTPs'],
      summary: 'Generate new recovery codes',
      description: 'Generate a new set of recovery codes.',
      operationId: 'regenerateCodes',
    },
  })
  .post('/user/otp/sms', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: 'Error' },
    detail: {
      tags: ['TwoFactorAuth'],
      summary: 'Enable two factor auth using sms',
      description: 'Enables two factor authentication with sms.',
      operationId: 'enableTfaSms',
    },
  })
  .delete('/user/otp/sms', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['TwoFactorAuth'],
      summary: 'Disable two factor authentication',
      description: 'Disables two factor authentication.',
      operationId: 'disableTfaSms',
    },
  })
  .post('/user/otp/sms/receive', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 422: 'Error', 500: 'Error' },
    detail: {
      tags: ['OTPs'],
      summary: 'Receive an OTP per sms',
      description: "Sends an OTP to the user's mobile phone.",
      operationId: 'receiveCodes',
    },
  })
  .post('/user/otp/verify/:otp', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.findEnsureOtpParams,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['OTPs'],
      summary: 'Verify user by providing an OTP',
      description:
        'It verifies the user once a valid OTP is provided. It gives back a session token, essentially logging in the user.',
      operationId: 'findEnsureOtp',
    },
  })
