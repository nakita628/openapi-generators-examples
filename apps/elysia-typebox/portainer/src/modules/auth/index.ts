import { Elysia, t } from 'elysia'
import {
  AuthAuthenticatePayloadSchema,
  AuthAuthenticateResponseSchema,
  AuthOauthPayloadSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    AuthAuthenticatePayload: AuthAuthenticatePayloadSchema,
    AuthAuthenticateResponse: AuthAuthenticateResponseSchema,
    AuthOauthPayload: AuthOauthPayloadSchema,
  })
  .post('/auth', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthAuthenticatePayload',
    response: { 200: 'AuthAuthenticateResponse', 400: t.Void(), 422: t.Void(), 500: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Authenticate',
      description:
        '**Access policy**: public\nUse this environment(endpoint) to authenticate against Portainer using a username and password.',
      operationId: 'AuthenticateUser',
    },
  })
  .post('/auth/logout', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 500: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Logout',
      description: '**Access policy**: public',
      operationId: 'Logout',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/auth/oauth/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthOauthPayload',
    response: { 200: 'AuthAuthenticateResponse', 400: t.Void(), 422: t.Void(), 500: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Authenticate with OAuth',
      description: '**Access policy**: public',
      operationId: 'ValidateOAuth',
    },
  })
