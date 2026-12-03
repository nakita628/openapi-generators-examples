import { Elysia } from 'elysia'
import {
  EmbedAllRequestSchema,
  EmbedAllResponseSchema,
  ErrorResponseSchema,
  ErrorTypeSchema,
  InputSchema,
  InputTypeSchema,
  TruncationDirectionSchema,
} from '../../components/schemas'
import { EmbedAllModel } from './model'

export const embedAll = new Elysia()
  .model({
    EmbedAllRequest: EmbedAllRequestSchema,
    EmbedAllResponse: EmbedAllResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorType: ErrorTypeSchema,
    Input: InputSchema,
    InputType: InputTypeSchema,
    TruncationDirection: TruncationDirectionSchema,
  })
  .post('/embed_all', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmbedAllRequest',
    response: {
      200: 'EmbedAllResponse',
      400: 'ErrorResponse',
      413: 'ErrorResponse',
      422: 'ErrorResponse',
      424: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['Text Embeddings Inference'],
      summary: 'Get all Embeddings without Pooling.',
      description: 'Returns a 424 status code if the model is not an embedding model.',
      operationId: 'embed_all',
    },
  })
