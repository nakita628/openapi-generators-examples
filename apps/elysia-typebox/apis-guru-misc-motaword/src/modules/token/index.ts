import { Elysia } from 'elysia'
import {
  ErrorSchema,
  TokenSchema,
  TokenErrorSchema,
  TokenRequestSchema,
} from '../../components/schemas'
import { TokenModel } from './model'

export const token = new Elysia()
  .model({
    Error: ErrorSchema,
    Token: TokenSchema,
    TokenError: TokenErrorSchema,
    TokenRequest: TokenRequestSchema,
  })
  .post('/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenRequest',
    response: { 200: 'Token', default: 'TokenError' },
    detail: {
      tags: ['Auth'],
      summary: 'Retrieve an access token',
      description:
        'MotaWord API is using OAuth2 procedures when authenticating or authorizing your API call.\n',
      operationId: 'getAccessToken',
      security: [{ basicAuth: [] }],
    },
  })
