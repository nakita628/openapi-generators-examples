import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/auth/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.loginBody,
    response: { 200: AuthModel.loginResponse200 },
    detail: {
      tags: ['Authentication'],
      summary: 'Retrieve a Temporary Access Token',
      description: 'Retrieve a Temporary Access Token',
      operationId: 'login',
    },
  })
  .post('/auth/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.refreshBody,
    response: { 200: AuthModel.refreshResponse200, 401: AuthModel.refreshResponse401 },
    detail: {
      tags: ['Authentication'],
      summary: 'Refresh Token',
      description: 'Refresh a Temporary Access Token.',
      operationId: 'refresh',
    },
  })
  .post('/auth/logout', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.logoutBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Log Out',
      description: 'Log Out',
      operationId: 'logout',
    },
  })
  .post('/auth/password/request', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.passwordRequestBody,
    response: { 401: AuthModel.passwordRequestResponse401 },
    detail: {
      tags: ['Authentication'],
      summary: 'Request a Password Reset',
      description:
        'Request that a password reset email be sent. This does not apply to users authenticated through external providers (OAuth, SAML, LDAP, etc.).',
      operationId: 'passwordRequest',
    },
  })
  .post('/auth/password/reset', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.passwordResetBody,
    response: { 401: AuthModel.passwordResetResponse401 },
    detail: {
      tags: ['Authentication'],
      summary: 'Reset a Password',
      description:
        'The request a password reset endpoint sends an email with a link to the admin app which in turn uses this endpoint to allow the user to reset their password.',
      operationId: 'passwordReset',
    },
  })
  .get('/auth/oauth', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel.oauthResponse200, 401: AuthModel.oauthResponse401 },
    detail: {
      tags: ['Authentication'],
      summary: 'List OAuth Providers',
      description: 'List configured OAuth providers.',
      operationId: 'oauth',
    },
  })
  .get('/auth/oauth/:provider', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AuthModel.oauthProviderParams,
    query: AuthModel.oauthProviderQuery,
    response: { 200: AuthModel.oauthProviderResponse200, 401: AuthModel.oauthProviderResponse401 },
    detail: {
      tags: ['Authentication'],
      summary: 'Authenticated using an OAuth provider',
      description: 'Start OAuth flow using the specified provider',
      operationId: 'oauthProvider',
    },
  })
