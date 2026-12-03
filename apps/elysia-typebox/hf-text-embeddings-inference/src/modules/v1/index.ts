import { Elysia } from 'elysia'
import {
  EmbeddingSchema,
  EncodingFormatSchema,
  ErrorTypeSchema,
  InputSchema,
  InputTypeSchema,
  OpenAICompatEmbeddingSchema,
  OpenAICompatErrorResponseSchema,
  OpenAICompatRequestSchema,
  OpenAICompatResponseSchema,
  OpenAICompatUsageSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Embedding: EmbeddingSchema,
    EncodingFormat: EncodingFormatSchema,
    ErrorType: ErrorTypeSchema,
    Input: InputSchema,
    InputType: InputTypeSchema,
    OpenAICompatEmbedding: OpenAICompatEmbeddingSchema,
    OpenAICompatErrorResponse: OpenAICompatErrorResponseSchema,
    OpenAICompatRequest: OpenAICompatRequestSchema,
    OpenAICompatResponse: OpenAICompatResponseSchema,
    OpenAICompatUsage: OpenAICompatUsageSchema,
  })
  .post('/v1/embeddings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OpenAICompatRequest',
    response: {
      200: 'OpenAICompatResponse',
      400: 'OpenAICompatErrorResponse',
      413: 'OpenAICompatErrorResponse',
      422: 'OpenAICompatErrorResponse',
      424: 'OpenAICompatErrorResponse',
      429: 'OpenAICompatErrorResponse',
    },
    detail: {
      tags: ['Text Embeddings Inference'],
      summary:
        'OpenAI compatible route. Returns a 424 status code if the model is not an embedding model.',
      operationId: 'openai_embed',
    },
  })
