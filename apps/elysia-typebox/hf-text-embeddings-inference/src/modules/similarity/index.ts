import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  ErrorTypeSchema,
  SimilarityInputSchema,
  SimilarityParametersSchema,
  SimilarityRequestSchema,
  SimilarityResponseSchema,
  TruncationDirectionSchema,
} from '../../components/schemas'
import { SimilarityModel } from './model'

export const similarity = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    ErrorType: ErrorTypeSchema,
    SimilarityInput: SimilarityInputSchema,
    SimilarityParameters: SimilarityParametersSchema,
    SimilarityRequest: SimilarityRequestSchema,
    SimilarityResponse: SimilarityResponseSchema,
    TruncationDirection: TruncationDirectionSchema,
  })
  .post('/similarity', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimilarityRequest',
    response: {
      200: 'SimilarityResponse',
      400: 'ErrorResponse',
      413: 'ErrorResponse',
      422: 'ErrorResponse',
      424: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['Text Embeddings Inference'],
      summary:
        'Get Sentence Similarity. Returns a 424 status code if the model is not an embedding model.',
      operationId: 'similarity',
    },
  })
