import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  ErrorTypeSchema,
  RankSchema,
  RerankRequestSchema,
  RerankResponseSchema,
  TruncationDirectionSchema,
} from '../../components/schemas'
import { RerankModel } from './model'

export const rerank = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    ErrorType: ErrorTypeSchema,
    Rank: RankSchema,
    RerankRequest: RerankRequestSchema,
    RerankResponse: RerankResponseSchema,
    TruncationDirection: TruncationDirectionSchema,
  })
  .post('/rerank', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RerankRequest',
    response: {
      200: 'RerankResponse',
      400: 'ErrorResponse',
      413: 'ErrorResponse',
      422: 'ErrorResponse',
      424: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['Text Embeddings Inference'],
      summary:
        'Get Ranks. Returns a 424 status code if the model is not a Sequence Classification model with',
      description: 'a single class.',
      operationId: 'rerank',
    },
  })
