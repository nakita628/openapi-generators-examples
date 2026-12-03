import { Elysia } from 'elysia'
import {
  EmbedRequestSchema,
  EmbedResponseSchema,
  ErrorResponseSchema,
  ErrorTypeSchema,
  InputSchema,
  InputTypeSchema,
  TruncationDirectionSchema,
} from '../../components/schemas'
import { EmbedModel } from './model'

export const embed = new Elysia()
  .model({
    EmbedRequest: EmbedRequestSchema,
    EmbedResponse: EmbedResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorType: ErrorTypeSchema,
    Input: InputSchema,
    InputType: InputTypeSchema,
    TruncationDirection: TruncationDirectionSchema,
  })
  .post('/embed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmbedRequest',
    response: {
      200: 'EmbedResponse',
      400: 'ErrorResponse',
      413: 'ErrorResponse',
      422: 'ErrorResponse',
      424: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['Text Embeddings Inference'],
      summary: 'Get Embeddings. Returns a 424 status code if the model is not an embedding model.',
      operationId: 'embed',
    },
  })
