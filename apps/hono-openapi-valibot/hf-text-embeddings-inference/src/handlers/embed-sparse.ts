import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  EmbedSparseRequestSchema,
  EmbedSparseResponseSchema,
  ErrorResponseSchema,
} from '../components'

export const embedSparseHandler = new Hono().post(
  '/embed_sparse',
  describeRoute({
    tags: ['Text Embeddings Inference'],
    summary:
      'Get Sparse Embeddings. Returns a 424 status code if the model is not an embedding model with SPLADE pooling.',
    operationId: 'embed_sparse',
    responses: {
      '200': {
        description: 'Embeddings',
        content: { 'application/json': { schema: resolver(EmbedSparseResponseSchema) } },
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
  validator('json', EmbedSparseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
