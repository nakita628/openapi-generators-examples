import { Elysia } from 'elysia'
import {
  DecodeRequestSchema,
  DecodeResponseSchema,
  ErrorResponseSchema,
  ErrorTypeSchema,
  InputIdsSchema,
} from '../../components/schemas'
import { DecodeModel } from './model'

export const decode = new Elysia()
  .model({
    DecodeRequest: DecodeRequestSchema,
    DecodeResponse: DecodeResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorType: ErrorTypeSchema,
    InputIds: InputIdsSchema,
  })
  .post('/decode', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DecodeRequest',
    response: {
      200: 'DecodeResponse',
      400: 'ErrorResponse',
      413: 'ErrorResponse',
      422: 'ErrorResponse',
    },
    detail: {
      tags: ['Text Embeddings Inference'],
      summary: 'Decode input ids',
      operationId: 'decode',
    },
  })
