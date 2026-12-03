import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
        content: { 'application/json': { schema: resolver(TokenizeResponseSchema) } },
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
  validator('json', TokenizeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
