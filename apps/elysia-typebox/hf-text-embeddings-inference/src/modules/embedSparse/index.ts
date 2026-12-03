import { Elysia } from 'elysia'
import {
  EmbedSparseRequestSchema,
  EmbedSparseResponseSchema,
  ErrorResponseSchema,
  ErrorTypeSchema,
  InputSchema,
  InputTypeSchema,
  SparseValueSchema,
  TruncationDirectionSchema,
} from '../../components/schemas'
import { EmbedSparseModel } from './model'

export const embedSparse = new Elysia()
  .model({
    EmbedSparseRequest: EmbedSparseRequestSchema,
    EmbedSparseResponse: EmbedSparseResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorType: ErrorTypeSchema,
    Input: InputSchema,
    InputType: InputTypeSchema,
    SparseValue: SparseValueSchema,
    TruncationDirection: TruncationDirectionSchema,
  })
  .post('/embed_sparse', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmbedSparseRequest',
    response: {
      200: 'EmbedSparseResponse',
      400: 'ErrorResponse',
      413: 'ErrorResponse',
      422: 'ErrorResponse',
      424: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['Text Embeddings Inference'],
      summary:
        'Get Sparse Embeddings. Returns a 424 status code if the model is not an embedding model with SPLADE pooling.',
      operationId: 'embed_sparse',
    },
  })
