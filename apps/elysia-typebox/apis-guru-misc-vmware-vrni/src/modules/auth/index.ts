import { Elysia, t } from 'elysia'
import {
  ApiErrorSchema,
  DomainSchema,
  ErrorDetailSchema,
  TokenSchema,
  UserCredentialSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    Domain: DomainSchema,
    ErrorDetail: ErrorDetailSchema,
    Token: TokenSchema,
    UserCredential: UserCredentialSchema,
  })
  .post('/auth/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserCredential',
    response: { 200: 'Token', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Create an auth token',
      description:
        '<html><body> vRealize Network Insight supports token based authentication.Tokens are non-modifiable identifiers returned by the system when the user has successfully authenticated using valid credentials. Token expires after expiry time returned in the response. All API requests must provide the auth token in Authorization header in following format.<br> Authorization &#58; NetworkInsight {token} <br> If a token is invalid or expired, 401-Unauthorized error gets returned in the response of the API request. </body></html>',
      operationId: 'create',
    },
  })
  .delete('/auth/token', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Delete an auth token.',
      description:
        'Deletes the auth token provided in Authorization header.\nDeleting an expired or invalid token will result in 401 Unauthorized error.',
      operationId: 'delete',
      security: [{ ApiKeyAuth: [] }],
    },
  })
