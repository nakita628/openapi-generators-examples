import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorResponseSchema,
  SimilarityRequestSchema,
  SimilarityResponseSchema,
} from '../components'

export const similarityHandler = new Hono().post(
  '/similarity',
  describeRoute({
    tags: ['Text Embeddings Inference'],
    summary:
      'Get Sentence Similarity. Returns a 424 status code if the model is not an embedding model.',
    operationId: 'similarity',
    responses: {
      '200': {
        description: 'Sentence Similarity',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SimilarityResponseSchema)),
          },
        },
      },
      '400': {
        description: 'Batch is empty',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Batch is empty', error_type: 'empty' },
          },
        },
      },
      '413': {
        description: 'Batch size error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Batch size error', error_type: 'validation' },
          },
        },
      },
      '422': {
        description: 'Tokenization error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Tokenization error', error_type: 'tokenizer' },
          },
        },
      },
      '424': {
        description: 'Embedding Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Inference failed', error_type: 'backend' },
          },
        },
      },
      '429': {
        description: 'Model is overloaded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Model is overloaded', error_type: 'overloaded' },
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(SimilarityRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
