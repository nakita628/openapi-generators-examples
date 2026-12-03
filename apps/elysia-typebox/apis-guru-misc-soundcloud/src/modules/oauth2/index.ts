import { Elysia, t } from 'elysia'
import {
  AuthorizationCodeSchema,
  ErrorSchema,
  PasswordSchema,
  RefreshTokenSchema,
} from '../../components/schemas'
import { Oauth2Model } from './model'

export const oauth2 = new Elysia()
  .model({
    AuthorizationCode: AuthorizationCodeSchema,
    Error: ErrorSchema,
    Password: PasswordSchema,
    RefreshToken: RefreshTokenSchema,
  })
  .post('/oauth2/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.postOauth2TokenBody,
    response: { 200: t.Void(), 400: Oauth2Model.postOauth2TokenResponse400, 401: t.Void() },
    detail: {
      tags: ['oauth'],
      summary:
        'This endpoint accepts POST requests and is used to provision access tokens once a user has authorized your application.',
      operationId: 'postOauth2Token',
      security: [{ ClientId: [] }],
    },
  })
