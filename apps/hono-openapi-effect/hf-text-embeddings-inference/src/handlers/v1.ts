import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OpenAICompatErrorResponseSchema,
  OpenAICompatRequestSchema,
  OpenAICompatResponseSchema,
} from '../components'

export const v1Handler = new Hono().post(
  '/v1/embeddings',
  describeRoute({
    tags: ['Text Embeddings Inference'],
    summary:
      'OpenAI compatible route. Returns a 424 status code if the model is not an embedding model.',
    operationId: 'openai_embed',
    responses: {
      '200': {
        description: 'Embeddings',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpenAICompatResponseSchema)),
          },
        },
      },
      '400': {
        description: 'Batch is empty',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpenAICompatErrorResponseSchema)),
            example: { message: 'Batch is empty', type: 'empty' },
          },
        },
      },
      '413': {
        description: 'Batch size error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpenAICompatErrorResponseSchema)),
            example: { message: 'Batch size error', type: 'validation' },
          },
        },
      },
      '422': {
        description: 'Tokenization error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpenAICompatErrorResponseSchema)),
            example: { message: 'Tokenization error', type: 'tokenizer' },
          },
        },
      },
      '424': {
        description: 'Embedding Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpenAICompatErrorResponseSchema)),
            example: { message: 'Inference failed', type: 'backend' },
          },
        },
      },
      '429': {
        description: 'Model is overloaded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpenAICompatErrorResponseSchema)),
            example: { message: 'Model is overloaded', type: 'overloaded' },
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(OpenAICompatRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
