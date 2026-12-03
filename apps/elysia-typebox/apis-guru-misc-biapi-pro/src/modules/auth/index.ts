import { Elysia, t } from 'elysia'
import { AuthModel } from './model'

export const auth = new Elysia()
  .post('/auth/init', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.postAuthInitBody,
    response: { 200: AuthModel.postAuthInitResponse200 },
    detail: {
      tags: ['Authentication'],
      summary: 'Create a new anonymous user',
      description:
        'This endpoint creates a new temporary token related to a new anonymous user.<br><br>It will expire 30 minutes after.<br><br>Note: if you supply client_id and client_secret, or if you call this endpoint with the manage_token, the token will be permanent.<br><br>',
      operationId: 'postAuthInit',
    },
  })
  .post('/auth/jwt', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.postAuthJwtBody,
    response: { 200: AuthModel.postAuthJwtResponse200 },
    detail: {
      tags: ['Authentication'],
      summary: 'Generate a user jwt token',
      description:
        'This endpoint generates a new jwt token for the user. This token will last the time in minutes given by the config key auth.default_token_expire (permanent if this the parameter expire=False is given)<br><br>',
      operationId: 'postAuthJwt',
    },
  })
  .post('/auth/renew', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.postAuthRenewBody,
    response: { 200: AuthModel.postAuthRenewResponse200 },
    detail: {
      tags: ['Authentication'],
      summary: 'Get a new access token given an user id and client credentials',
      operationId: 'postAuthRenew',
    },
  })
  .post('/auth/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.postAuthTokenBody,
    response: { 200: AuthModel.postAuthTokenResponse200 },
    detail: {
      tags: ['PFM'],
      summary: 'Login to API with credentials',
      description:
        'Request a new user token by giving an username and a password. Or a manage payment token by giving a client<br><br><br><br>',
      operationId: 'postAuthToken',
    },
  })
  .delete('/auth/token', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Authentication', 'PFM'],
      summary: 'Remove user access',
      description: 'This endpoint removes the token in use.<br><br>',
      operationId: 'deleteAuthToken',
    },
  })
  .post('/auth/token/access', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.postAuthTokenAccessBody,
    response: { 200: AuthModel.postAuthTokenAccessResponse200 },
    detail: {
      tags: ['Authentication'],
      summary: 'Transform a temporary code to a access_token',
      description:
        'In order to register a new user with the OAuth 2 process, the client has to call this endpoint to request a granted access_token with the received temporary code.<br><br>',
      operationId: 'postAuthTokenAccess',
    },
  })
  .get('/auth/token/code', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel.getAuthTokenCodeResponse200 },
    detail: {
      tags: ['Authentication'],
      summary: 'Generate a user temporary token',
      description:
        "This endpoint generates a new temporary token for the user.<br><br>In case the access_token is used by a trusted device, and you want to let another one (for example a web browser) access to user resources, use this service to create a token which will expire in 30 minutes.<br><br>Additionally, you can also generate a temporary single-use token by specifying 'type=singleAccess' as query parameter. A single-use token can only be used once no matter the endpoint being accessed.<br><br>",
      operationId: 'getAuthTokenCode',
    },
  })
