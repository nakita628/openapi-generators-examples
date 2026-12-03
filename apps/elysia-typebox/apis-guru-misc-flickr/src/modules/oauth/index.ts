import { Elysia } from 'elysia'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .get('/oauth/access_token', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthModel.getAccessTokenQuery,
    response: { 200: OauthModel.getAccessTokenResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Returns an access token',
      operationId: 'getAccessToken',
    },
  })
  .get('/oauth/request_token', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthModel.getRequestTokenQuery,
    response: { 200: OauthModel.getRequestTokenResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Returns an oauth token and oauth token secret',
      operationId: 'getRequestToken',
    },
  })
