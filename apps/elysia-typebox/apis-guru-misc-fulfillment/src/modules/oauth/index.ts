import { Elysia } from 'elysia'
import { OauthModel } from './model'

export const oauth = new Elysia().post('/oauth/access_token', ({ body }) => { throw new Error('Not implemented') }, {
  body: OauthModel.postOauthAccessTokenBody,
  response: {
    200: OauthModel.postOauthAccessTokenResponse200,
    401: OauthModel.postOauthAccessTokenResponse401,
  },
  detail: {
    tags: ['Auth'],
    summary: 'Generate an Access Token',
    description:
      'By default tokens are valid for 7 days while refresh tokens are valid for 30 days. If your `grant_type` is "password" include the `username` and `password`, if however your `grant_type` is "refresh_token" the username/password are not required, instead set the `refresh_token`',
    operationId: 'post-oauth-access_token',
  },
})
