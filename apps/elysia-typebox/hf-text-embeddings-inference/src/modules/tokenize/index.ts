import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  ErrorTypeSchema,
  SimpleTokenSchema,
  TokenizeInputSchema,
  TokenizeRequestSchema,
  TokenizeResponseSchema,
} from '../../components/schemas'
import { TokenizeModel } from './model'

export const tokenize = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    ErrorType: ErrorTypeSchema,
    SimpleToken: SimpleTokenSchema,
    TokenizeInput: TokenizeInputSchema,
    TokenizeRequest: TokenizeRequestSchema,
    TokenizeResponse: TokenizeResponseSchema,
  })
  .post('/tokenize', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenizeRequest',
    response: {
      200: 'TokenizeResponse',
      400: 'ErrorResponse',
      413: 'ErrorResponse',
      422: 'ErrorResponse',
    },
    detail: {
      tags: ['Text Embeddings Inference'],
      summary: 'Tokenize inputs',
      operationId: 'tokenize',
    },
  })
