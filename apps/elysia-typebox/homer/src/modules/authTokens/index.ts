import { Elysia, t } from 'elysia'
import {
  AuthTokenCreateSchema,
  AuthTokenCreateResponseSchema,
  AuthTokenItemSchema,
  AuthTokenListResponseSchema,
  AuthTokenResponseSchema,
  AuthTokenUpdateSchema,
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  IdResponseSchema,
  MetaSchema,
  PaginationSchema,
} from '../../components/schemas'
import { AuthTokensModel } from './model'

export const authTokens = new Elysia()
  .model({
    AuthTokenCreate: AuthTokenCreateSchema,
    AuthTokenCreateResponse: AuthTokenCreateResponseSchema,
    AuthTokenItem: AuthTokenItemSchema,
    AuthTokenListResponse: AuthTokenListResponseSchema,
    AuthTokenResponse: AuthTokenResponseSchema,
    AuthTokenUpdate: AuthTokenUpdateSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    IdResponse: IdResponseSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
  })
  .get('/auth-tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthTokensModel.authTokensListQuery,
    response: {
      200: 'AuthTokenListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tokens'],
      summary: 'List auth tokens (admin)',
      operationId: 'authTokensList',
    },
  })
  .post('/auth-tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthTokenCreate',
    response: {
      201: 'AuthTokenCreateResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tokens'],
      summary: 'Create auth token (admin)',
      operationId: 'authTokensCreate',
    },
  })
  .get('/auth-tokens/:tokenId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthTokensModel.authTokensGetParams,
    response: {
      200: 'AuthTokenResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Tokens'], summary: 'Get auth token (admin)', operationId: 'authTokensGet' },
  })
  .put('/auth-tokens/:tokenId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthTokensModel.authTokensUpdateParams,
    body: 'AuthTokenUpdate',
    response: {
      200: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tokens'],
      summary: 'Update auth token (admin)',
      operationId: 'authTokensUpdate',
    },
  })
  .delete('/auth-tokens/:tokenId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthTokensModel.authTokensDeleteParams,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tokens'],
      summary: 'Delete auth token (admin)',
      operationId: 'authTokensDelete',
    },
  })
