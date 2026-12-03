import { Elysia, t } from 'elysia'
import {
  AuthCodeCreateDtoSchema,
  AuthCodeExchangeDtoSchema,
  AuthCodeResponseDtoSchema,
  AuthStatusResponseDtoSchema,
  ChangePasswordDtoSchema,
  LoginCredentialDtoSchema,
  LoginResponseDtoSchema,
  LogoutResponseDtoSchema,
  PinCodeChangeDtoSchema,
  PinCodeResetDtoSchema,
  PinCodeSetupDtoSchema,
  SessionUnlockDtoSchema,
  SignUpDtoSchema,
  UserAdminResponseDtoSchema,
  UserAvatarColorSchema,
  UserLicenseSchema,
  UserStatusSchema,
  ValidateAccessTokenResponseDtoSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    AuthCodeCreateDto: AuthCodeCreateDtoSchema,
    AuthCodeExchangeDto: AuthCodeExchangeDtoSchema,
    AuthCodeResponseDto: AuthCodeResponseDtoSchema,
    AuthStatusResponseDto: AuthStatusResponseDtoSchema,
    ChangePasswordDto: ChangePasswordDtoSchema,
    LoginCredentialDto: LoginCredentialDtoSchema,
    LoginResponseDto: LoginResponseDtoSchema,
    LogoutResponseDto: LogoutResponseDtoSchema,
    PinCodeChangeDto: PinCodeChangeDtoSchema,
    PinCodeResetDto: PinCodeResetDtoSchema,
    PinCodeSetupDto: PinCodeSetupDtoSchema,
    SessionUnlockDto: SessionUnlockDtoSchema,
    SignUpDto: SignUpDtoSchema,
    UserAdminResponseDto: UserAdminResponseDtoSchema,
    UserAvatarColor: UserAvatarColorSchema,
    UserLicense: UserLicenseSchema,
    UserStatus: UserStatusSchema,
    ValidateAccessTokenResponseDto: ValidateAccessTokenResponseDtoSchema,
  })
  .post('/auth/admin-sign-up', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignUpDto',
    response: { 201: 'UserAdminResponseDto' },
    detail: {
      tags: ['Authentication'],
      summary: 'Register admin',
      description: 'Create the first admin user in the system.',
      operationId: 'signUpAdmin',
    },
  })
  .post('/auth/change-password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChangePasswordDto',
    response: { 200: 'UserAdminResponseDto' },
    detail: {
      tags: ['Authentication'],
      summary: 'Change password',
      description: 'Change the password of the current user.',
      operationId: 'changePassword',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/auth/code', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthCodeCreateDto',
    response: { 201: 'AuthCodeResponseDto' },
    detail: {
      tags: ['Authentication'],
      summary: 'Create app login code',
      description: 'Create a one-time code that the mobile app exchanges for a session.',
      operationId: 'createAuthCode',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/auth/exchange', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthCodeExchangeDto',
    response: { 201: 'LoginResponseDto' },
    detail: {
      tags: ['Authentication'],
      summary: 'Exchange app login code',
      description: 'Exchange a one-time code and its code verifier for a session.',
      operationId: 'exchangeAuthCode',
    },
  })
  .post('/auth/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoginCredentialDto',
    response: { 201: 'LoginResponseDto' },
    detail: {
      tags: ['Authentication'],
      summary: 'Login',
      description: 'Login with username and password and receive a session token.',
      operationId: 'login',
    },
  })
  .post('/auth/logout', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LogoutResponseDto' },
    detail: {
      tags: ['Authentication'],
      summary: 'Logout',
      description: 'Logout the current user and invalidate the session token.',
      operationId: 'logout',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/auth/pin-code', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PinCodeChangeDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Change pin code',
      description: 'Change the pin code for the current user.',
      operationId: 'changePinCode',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/auth/pin-code', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PinCodeSetupDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Setup pin code',
      description: 'Setup a new pin code for the current user.',
      operationId: 'setupPinCode',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/auth/pin-code', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PinCodeResetDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Reset pin code',
      description: 'Reset the pin code for the current user by providing the account password',
      operationId: 'resetPinCode',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/auth/session/lock', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Lock auth session',
      description: 'Remove elevated access to locked assets from the current session.',
      operationId: 'lockAuthSession',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/auth/session/unlock', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SessionUnlockDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Unlock auth session',
      description:
        'Temporarily grant the session elevated access to locked assets by providing the correct PIN code.',
      operationId: 'unlockAuthSession',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/auth/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AuthStatusResponseDto' },
    detail: {
      tags: ['Authentication'],
      summary: 'Retrieve auth status',
      description:
        'Get information about the current session, including whether the user has a password, and if the session can access locked assets.',
      operationId: 'getAuthStatus',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/auth/validateToken', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ValidateAccessTokenResponseDto' },
    detail: {
      tags: ['Authentication'],
      summary: 'Validate access token',
      description: 'Validate the current authorization method is still valid.',
      operationId: 'validateAccessToken',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
