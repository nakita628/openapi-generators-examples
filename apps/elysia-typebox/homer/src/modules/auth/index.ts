import { Elysia, t } from 'elysia'
import {
  AuthProvidersResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  MetaSchema,
  OAuth2TokenExchangeSchema,
  PaginationSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    AuthProvidersResponse: AuthProvidersResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    LoginRequest: LoginRequestSchema,
    LoginResponse: LoginResponseSchema,
    Meta: MetaSchema,
    OAuth2TokenExchange: OAuth2TokenExchangeSchema,
    Pagination: PaginationSchema,
  })
  .post('/auth/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoginRequest',
    response: {
      201: 'LoginResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Auth'], summary: 'Create session (login)', operationId: 'authSessionCreate' },
  })
  .delete('/auth/sessions/:sessionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.authSessionDeleteParams,
    response: { 204: t.Void(), 401: 'ErrorResponse', 404: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: { tags: ['Auth'], summary: 'Close session (logout)', operationId: 'authSessionDelete' },
  })
  .get('/auth/providers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AuthProvidersResponse', 400: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['Auth'],
      summary: 'List authentication providers',
      operationId: 'authProvidersList',
    },
  })
  .get('/auth/oauth2/:provider/redirect', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.authOauth2RedirectParams,
    response: { 302: t.Void(), 400: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: { tags: ['Auth'], summary: 'OAuth2 redirect', operationId: 'authOauth2Redirect' },
  })
  .get('/auth/oauth2/:provider/callback', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.authOauth2CallbackParams,
    response: { 302: t.Void(), 400: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: { tags: ['Auth'], summary: 'OAuth2 callback', operationId: 'authOauth2Callback' },
  })
  .post('/auth/oauth2/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuth2TokenExchange',
    response: {
      201: 'LoginResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Auth'],
      summary: 'Exchange one-time token for JWT',
      operationId: 'authOauth2TokenExchange',
    },
  })
