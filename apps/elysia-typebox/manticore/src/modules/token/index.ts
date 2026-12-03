import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  ResponseErrorSchema,
  ResponseErrorDetailsSchema,
  ResponseErrorTextSchema,
  TokenRequestSchema,
  TokenResponseSchema,
} from '../../components/schemas'
import { TokenModel } from './model'

export const token = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    ResponseError: ResponseErrorSchema,
    ResponseErrorDetails: ResponseErrorDetailsSchema,
    ResponseErrorText: ResponseErrorTextSchema,
    TokenRequest: TokenRequestSchema,
    TokenResponse: TokenResponseSchema,
  })
  .post('/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenRequest',
    response: { 200: 'TokenResponse', 401: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Utils'],
      summary: 'Create or rotate a bearer token',
      description:
        'Create or rotate a bearer token for the authenticated HTTP user.\nRequires HTTP Basic authentication with a Manticore user name and password. The endpoint returns the raw token.\nExample:\n\n  ```\n  curl -u admin:password -X POST http://127.0.0.1:9308/token -d "{}"\n  ```\n',
      operationId: 'token',
      security: [{ basicAuth: [] }],
    },
  })
