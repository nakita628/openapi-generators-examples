import { Elysia, t } from 'elysia'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .post('/oauth/access_token', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Authentication Extras\\Essentials'],
      summary: 'Exchange an authorization code for an access token',
      description: 'This method exchanges an OAuth authorization code for an OAuth access token.',
      operationId: 'exchange_auth_code',
    },
  })
  .post('/oauth/authorize/client', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Authentication Extras\\Essentials'],
      summary: 'Authorize a client with OAuth',
      description:
        'For information on utilizing OAuth client authorization, see our\n[authentication](/api/authentication#generate-unauthenticated-tokens) documentation or the\n[Client Credentials Grant](https://tools.ietf.org/html/draft-ietf-oauth-v2-31#section-4.4) section of the\n[OAuth spec](https://tools.ietf.org/html/draft-ietf-oauth-v2-31.',
      operationId: 'client_auth',
    },
  })
  .post('/oauth/authorize/vimeo_oauth1', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Authentication Extras\\Essentials'],
      summary: 'Convert OAuth 1 access tokens to OAuth 2 access tokens',
      description:
        'This method exchanges a legacy Advanced API OAuth 1 token for an APIv3 OAuth 2 token.',
      operationId: 'convert_access_token',
    },
  })
  .get('/oauth/verify', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Authentication Extras\\Essentials'],
      summary: 'Verify an OAuth 2 token',
      description: 'This method verifies that an OAuth 2 token exists.',
      operationId: 'verify_token',
    },
  })
