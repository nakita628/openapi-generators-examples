import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DecodeRequestSchema, DecodeResponseSchema, ErrorResponseSchema } from '../components'

export const decodeHandler = new Hono().post(
  '/decode',
  describeRoute({
    tags: ['Text Embeddings Inference'],
    summary: 'Decode input ids',
    operationId: 'decode',
    responses: {
      '200': {
        description: 'Decoded ids',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(DecodeResponseSchema)) },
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
  validator('json', Schema.toStandardSchemaV1(DecodeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
