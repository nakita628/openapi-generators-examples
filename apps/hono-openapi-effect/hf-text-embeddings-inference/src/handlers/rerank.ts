import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema, RerankRequestSchema, RerankResponseSchema } from '../components'

export const rerankHandler = new Hono().post(
  '/rerank',
  describeRoute({
    tags: ['Text Embeddings Inference'],
    summary:
      'Get Ranks. Returns a 424 status code if the model is not a Sequence Classification model with',
    description: 'a single class.',
    operationId: 'rerank',
    responses: {
      '200': {
        description: 'Ranks',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(RerankResponseSchema)) },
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
        description: 'Rerank Error',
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
  validator('json', Schema.toStandardSchemaV1(RerankRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
