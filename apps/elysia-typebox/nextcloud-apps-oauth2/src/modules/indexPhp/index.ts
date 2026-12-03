import { Elysia, t } from 'elysia'
import { IndexPhpModel } from './model'

export const indexPhp = new Elysia()
  .get('/index.php/apps/oauth2/authorize', ({ query }) => { throw new Error('Not implemented') }, {
    query: IndexPhpModel.loginRedirectorAuthorizeQuery,
    response: { 200: t.Void(), 303: t.Void() },
    detail: {
      tags: ['login_redirector'],
      summary: 'Authorize the user',
      operationId: 'login_redirector-authorize',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/index.php/apps/oauth2/api/v1/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexPhpModel.oauthApiGetTokenBody,
    response: {
      200: IndexPhpModel.oauthApiGetTokenResponse200,
      400: IndexPhpModel.oauthApiGetTokenResponse400,
      500: t.Void(),
    },
    detail: {
      tags: ['oauth_api'],
      summary: 'Get a token',
      operationId: 'oauth_api-get-token',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
