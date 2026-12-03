import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema, GenerateRequestSchema, TokenizeResponseSchema } from '../components'

export const tokenizeHandler = new Hono().post(
  '/tokenize',
  describeRoute({
    tags: ['Text Generation Inference'],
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
      '404': {
        description: 'No tokenizer found',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'No fast tokenizer available' },
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(GenerateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
