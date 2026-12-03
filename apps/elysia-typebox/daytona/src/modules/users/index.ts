import { Elysia, t } from 'elysia'
import {
  AccountProviderSchema,
  CreateLinkedAccountSchema,
  UserSchema,
  UserPublicKeySchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    AccountProvider: AccountProviderSchema,
    CreateLinkedAccount: CreateLinkedAccountSchema,
    User: UserSchema,
    UserPublicKey: UserPublicKeySchema,
  })
  .get('/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Get authenticated user',
      operationId: 'getAuthenticatedUser',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/users/account-providers', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.getAvailableAccountProvidersResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get available account providers',
      operationId: 'getAvailableAccountProviders',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/users/linked-accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateLinkedAccount',
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Link account',
      operationId: 'linkAccount',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/users/linked-accounts/:provider/:providerUserId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.unlinkAccountParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Unlink account',
      operationId: 'unlinkAccount',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/users/mfa/sms/enroll', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.enrollInSmsMfaResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Enroll in SMS MFA',
      operationId: 'enrollInSmsMfa',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
