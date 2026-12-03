import { Elysia, t } from 'elysia'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .post('/oauth/access_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.postOauthAccess_tokenBody,
    response: {
      200: OauthModel.postOauthAccess_tokenResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['OAuth'],
      summary: 'Obtain a access token',
      description:
        'Obtain an access token using the request token and the verification code you received after the user provided authorization. See section 6.3 of the OAuth v1.0a specification for more details. \n',
      operationId: 'postOauthAccess_token',
    },
  })
  .post('/oauth/live_session_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.postOauthLive_session_tokenBody,
    response: {
      200: OauthModel.postOauthLive_session_tokenResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['OAuth'],
      summary: 'Obtain a live session token',
      description:
        'In order to access protected IB resources, a live session token is required. This endpoint allows consumers to obtain a live session token to access these resources using an OAuth access token and the Diffie-Hellman prime and generator supplied during the registration process.\nNote this is an additional IB-specific step, and not part of the OAuth v1.0a specification. Please refer to the "OAuth at Interactive Brokers" document for more details.  https://www.interactivebrokers.com/webtradingapi/oauth.pdf\n',
      operationId: 'postOauthLive_session_token',
    },
  })
  .post('/oauth/request_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.postOauthRequest_tokenBody,
    response: {
      200: OauthModel.postOauthRequest_tokenResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['OAuth'],
      summary: 'Obtain a request token',
      description:
        'Obtain a request token. See section 6.1 of the OAuth v1.0a specification for more information. http://oauth.net/core/1.0a/#auth_step1\n\nNote we do not return an oauth_token_secret in the response as we are using RSA signatures rather than PLAINTEXT authentication. \n',
      operationId: 'postOauthRequest_token',
    },
  })
