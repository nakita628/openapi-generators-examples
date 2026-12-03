import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { EmbedRequestSchema, EmbedResponseSchema, ErrorResponseSchema } from '../components'

export const embedHandler = new Hono().post(
  '/embed',
  describeRoute({
    tags: ['Text Embeddings Inference'],
    summary: 'Get Embeddings. Returns a 424 status code if the model is not an embedding model.',
    operationId: 'embed',
    responses: {
      '200': {
        description: 'Embeddings',
        content: { 'application/json': { schema: resolver(EmbedResponseSchema) } },
      },
      '400': {
        description: 'Batch is empty',
        content: {
          'application/json': {
            schema: resolver(ErrorResponseSchema),
            example: { error: 'Batch is empty', error_type: 'empty' },
          },
        },
      },
      '413': {
        description: 'Batch size error',
        content: {
          'application/json': {
            schema: resolver(ErrorResponseSchema),
            example: { error: 'Batch size error', error_type: 'validation' },
          },
        },
      },
      '422': {
        description: 'Tokenization error',
        content: {
          'application/json': {
            schema: resolver(ErrorResponseSchema),
            example: { error: 'Tokenization error', error_type: 'tokenizer' },
          },
        },
      },
      '424': {
        description: 'Embedding Error',
        content: {
          'application/json': {
            schema: resolver(ErrorResponseSchema),
            example: { error: 'Inference failed', error_type: 'backend' },
          },
        },
      },
      '429': {
        description: 'Model is overloaded',
        content: {
          'application/json': {
            schema: resolver(ErrorResponseSchema),
            example: { error: 'Model is overloaded', error_type: 'overloaded' },
          },
        },
      },
    },
  }),
  validator('json', EmbedRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
