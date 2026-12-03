import { Elysia, t } from 'elysia'
import { TokenResponseSchema } from '../../components/schemas'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .model({ TokenResponse: TokenResponseSchema })
  .post('/oauth/login_callback/:client_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OauthModel.loginWithOauthParams,
    body: OauthModel.loginWithOauthBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['user'],
      summary: 'login with oauth authorization flow',
      operationId: 'loginWithOauth',
    },
  })
  .post('/oauth/connect_slack_callback', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.connectSlackCallbackInstanceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['oauth'],
      summary: 'connect slack callback instance',
      operationId: 'connectSlackCallbackInstance',
    },
  })
  .post('/oauth/connect_slack_instance', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.connectSlackInstanceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['oauth'],
      summary: 'connect slack instance (non-interactive; pre-minted bot token)',
      operationId: 'connectSlackInstance',
    },
  })
  .post('/oauth/connect_callback/:client_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OauthModel.connectCallbackParams,
    body: OauthModel.connectCallbackBody,
    response: { 200: 'TokenResponse' },
    detail: { tags: ['oauth'], summary: 'connect callback', operationId: 'connectCallback' },
  })
  .get('/oauth/list_logins', () => { throw new Error('Not implemented') }, {
    response: { 200: OauthModel.listOAuthLoginsResponse200 },
    detail: { tags: ['oauth'], summary: 'list oauth logins', operationId: 'listOAuthLogins' },
  })
  .get('/oauth/list_connects', () => { throw new Error('Not implemented') }, {
    response: { 200: OauthModel.listOAuthConnectsResponse200 },
    detail: { tags: ['oauth'], summary: 'list oauth connects', operationId: 'listOAuthConnects' },
  })
  .get('/oauth/get_connect/:client', ({ params }) => { throw new Error('Not implemented') }, {
    params: OauthModel.getOAuthConnectParams,
    response: { 200: OauthModel.getOAuthConnectResponse200 },
    detail: { tags: ['oauth'], summary: 'get oauth connect', operationId: 'getOAuthConnect' },
  })
  .post('/oauth/test_client_credentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.testOAuthClientCredentialsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['oauth'],
      summary: "test an instance OAuth entry's client credentials",
      description:
        'Runs the client-credentials token exchange with an instance OAuth entry, saved or not. Superadmin only.',
      operationId: 'testOAuthClientCredentials',
    },
  })
