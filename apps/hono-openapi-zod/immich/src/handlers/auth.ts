import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
  ValidateAccessTokenResponseDtoSchema,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/admin-sign-up',
    describeRoute({
      description: 'Create the first admin user in the system.',
      operationId: 'signUpAdmin',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserAdminResponseDtoSchema) } },
          description: '',
        },
      },
      summary: 'Register admin',
      tags: ['Authentication'],
    }),
    validator('json', SignUpDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/change-password',
    describeRoute({
      description: 'Change the password of the current user.',
      operationId: 'changePassword',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserAdminResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Change password',
      tags: ['Authentication'],
    }),
    validator('json', ChangePasswordDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/code',
    describeRoute({
      description: 'Create a one-time code that the mobile app exchanges for a session.',
      operationId: 'createAuthCode',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AuthCodeResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create app login code',
      tags: ['Authentication'],
    }),
    validator('json', AuthCodeCreateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/exchange',
    describeRoute({
      description: 'Exchange a one-time code and its code verifier for a session.',
      operationId: 'exchangeAuthCode',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LoginResponseDtoSchema) } },
          description: '',
        },
      },
      summary: 'Exchange app login code',
      tags: ['Authentication'],
    }),
    validator('json', AuthCodeExchangeDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/login',
    describeRoute({
      description: 'Login with username and password and receive a session token.',
      operationId: 'login',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LoginResponseDtoSchema) } },
          description: '',
        },
      },
      summary: 'Login',
      tags: ['Authentication'],
    }),
    validator('json', LoginCredentialDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/logout',
    describeRoute({
      description: 'Logout the current user and invalidate the session token.',
      operationId: 'logout',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogoutResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Logout',
      tags: ['Authentication'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/pin-code',
    describeRoute({
      description: 'Change the pin code for the current user.',
      operationId: 'changePinCode',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Change pin code',
      tags: ['Authentication'],
    }),
    validator('json', PinCodeChangeDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/pin-code',
    describeRoute({
      description: 'Setup a new pin code for the current user.',
      operationId: 'setupPinCode',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Setup pin code',
      tags: ['Authentication'],
    }),
    validator('json', PinCodeSetupDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/pin-code',
    describeRoute({
      description: 'Reset the pin code for the current user by providing the account password',
      operationId: 'resetPinCode',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Reset pin code',
      tags: ['Authentication'],
    }),
    validator('json', PinCodeResetDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/session/lock',
    describeRoute({
      description: 'Remove elevated access to locked assets from the current session.',
      operationId: 'lockAuthSession',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Lock auth session',
      tags: ['Authentication'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/session/unlock',
    describeRoute({
      description:
        'Temporarily grant the session elevated access to locked assets by providing the correct PIN code.',
      operationId: 'unlockAuthSession',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Unlock auth session',
      tags: ['Authentication'],
    }),
    validator('json', SessionUnlockDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/status',
    describeRoute({
      description:
        'Get information about the current session, including whether the user has a password, and if the session can access locked assets.',
      operationId: 'getAuthStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthStatusResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve auth status',
      tags: ['Authentication'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/validateToken',
    describeRoute({
      description: 'Validate the current authorization method is still valid.',
      operationId: 'validateAccessToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ValidateAccessTokenResponseDtoSchema) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Validate access token',
      tags: ['Authentication'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
