import { Elysia } from 'elysia'
import {
  CreateEmbeddingRequestSchema,
  CreateEmbeddingResponseSchema,
} from '../../components/schemas'
import { EmbeddingsModel } from './model'

export const embeddings = new Elysia()
  .model({
    CreateEmbeddingRequest: CreateEmbeddingRequestSchema,
    CreateEmbeddingResponse: CreateEmbeddingResponseSchema,
  })
  .post('/embeddings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateEmbeddingRequest',
    response: { 200: 'CreateEmbeddingResponse' },
    detail: {
      tags: ['OpenAI'],
      summary: 'Creates an embedding vector representing the input text.',
      operationId: 'createEmbedding',
    },
  })
