import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
        content: { 'application/json': { schema: resolver(DecodeResponseSchema) } },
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
    },
  }),
  validator('json', DecodeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
