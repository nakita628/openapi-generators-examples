import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema, TokenizeRequestSchema, TokenizeResponseSchema } from '../components'

export const tokenizeHandler = new Hono().post(
  '/tokenize',
  describeRoute({
    tags: ['Text Embeddings Inference'],
    summary: 'Tokenize inputs',
    operationId: 'tokenize',
    responses: {
      '200': {
        description: 'Tokenized ids',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TokenizeResponseSchema)),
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
    },
  }),
  validator('json', Schema.toStandardSchemaV1(TokenizeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
