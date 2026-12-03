import { Elysia, t } from 'elysia'
import { TokenResponseSchema } from '../../components/schemas'
import { Oauth2Model } from './model'

export const oauth2 = new Elysia()
  .model({ TokenResponse: TokenResponseSchema })
  .post('/oauth2/api/v1/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.generateTokenBody,
    response: { 200: 'TokenResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Authorization Token'],
      summary: 'Create Access Token',
      description: 'Generate OAuth 2.0 access tokens based on request parameters.',
      operationId: 'generateToken',
      security: [{ ssoBearer: [] }],
    },
  })
