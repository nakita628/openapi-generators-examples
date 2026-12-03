import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { CreateEmbeddingRequestSchema, CreateEmbeddingResponseSchema } from '../components'

export const embeddingsHandler = new Hono().post(
  '/embeddings',
  describeRoute({
    operationId: 'createEmbedding',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CreateEmbeddingResponseSchema) } },
        description: 'OK',
      },
    },
    summary: 'Creates an embedding vector representing the input text.',
    tags: ['OpenAI'],
  }),
  validator('json', CreateEmbeddingRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
