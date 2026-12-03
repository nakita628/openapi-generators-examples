import { Elysia } from 'elysia'
import { TokenRequestSchema, TokenResponseSchema } from '../../components/schemas'
import { Oauth2Model } from './model'

export const oauth2 = new Elysia()
  .model({ TokenRequest: TokenRequestSchema, TokenResponse: TokenResponseSchema })
  .post('/oauth2/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenRequest',
    response: { 200: 'TokenResponse' },
    detail: {
      tags: ['authentication'],
      summary: 'Get token for accessing APIs',
      operationId: 'auth.token',
    },
  })
