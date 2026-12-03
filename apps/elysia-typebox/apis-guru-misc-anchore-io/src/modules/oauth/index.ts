import { Elysia } from 'elysia'
import { ApiErrorResponseSchema, TokenResponseSchema } from '../../components/schemas'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .model({ ApiErrorResponse: ApiErrorResponseSchema, TokenResponse: TokenResponseSchema })
  .post('/oauth/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.get_oauth_tokenBody,
    response: { 200: 'TokenResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: [],
      description:
        'Request a jwt token for subsequent operations, this request is authenticated with normal HTTP auth',
      operationId: 'get_oauth_token',
    },
  })
