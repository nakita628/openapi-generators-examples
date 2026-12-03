import { Elysia, t } from 'elysia'
import { OauthModel } from './model'

export const oauth = new Elysia().get('/:blockType/oauth/authorize', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: OauthModel.credentialsAuthorizeOAuthParams,
  query: OauthModel.credentialsAuthorizeOAuthQuery,
  response: {
    307: t.Void(),
    400: OauthModel.credentialsAuthorizeOAuthResponse400,
    401: OauthModel.credentialsAuthorizeOAuthResponse401,
    403: OauthModel.credentialsAuthorizeOAuthResponse403,
    404: OauthModel.credentialsAuthorizeOAuthResponse404,
    500: OauthModel.credentialsAuthorizeOAuthResponse500,
  },
  detail: { tags: [], operationId: 'credentials.authorizeOAuth' },
})
