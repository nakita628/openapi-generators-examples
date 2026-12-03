import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CreateEmbeddingRequestSchema, CreateEmbeddingResponseSchema } from '../components'

export const embeddingsHandler = new Hono().post(
  '/embeddings',
  describeRoute({
    operationId: 'createEmbedding',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateEmbeddingResponseSchema)),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Creates an embedding vector representing the input text.',
    tags: ['OpenAI'],
  }),
  validator('json', Schema.toStandardSchemaV1(CreateEmbeddingRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
