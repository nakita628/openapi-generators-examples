import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OpenAICompatErrorResponseSchema,
  OpenAICompatRequestSchema,
  OpenAICompatResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          'application/json': { schema: resolver(toStandardSchemaV1(OpenAICompatResponseSchema)) },
        },
      },
      '400': {
        description: 'Batch is empty',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpenAICompatErrorResponseSchema)),
            example: { message: 'Batch is empty', type: 'empty' },
          },
        },
      },
      '413': {
        description: 'Batch size error',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpenAICompatErrorResponseSchema)),
            example: { message: 'Batch size error', type: 'validation' },
          },
        },
      },
      '422': {
        description: 'Tokenization error',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpenAICompatErrorResponseSchema)),
            example: { message: 'Tokenization error', type: 'tokenizer' },
          },
        },
      },
      '424': {
        description: 'Embedding Error',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpenAICompatErrorResponseSchema)),
            example: { message: 'Inference failed', type: 'backend' },
          },
        },
      },
      '429': {
        description: 'Model is overloaded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpenAICompatErrorResponseSchema)),
            example: { message: 'Model is overloaded', type: 'overloaded' },
          },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(OpenAICompatRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
