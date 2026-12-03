import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmbedSparseRequestSchema,
  EmbedSparseResponseSchema,
  ErrorResponseSchema,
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
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(EmbedSparseResponseSchema)) },
        },
      },
      '400': {
        description: 'Batch is empty',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Batch is empty', error_type: 'empty' },
          },
        },
      },
      '413': {
        description: 'Batch size error',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Batch size error', error_type: 'validation' },
          },
        },
      },
      '422': {
        description: 'Tokenization error',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Tokenization error', error_type: 'tokenizer' },
          },
        },
      },
      '424': {
        description: 'Embedding Error',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Inference failed', error_type: 'backend' },
          },
        },
      },
      '429': {
        description: 'Model is overloaded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Model is overloaded', error_type: 'overloaded' },
          },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(EmbedSparseRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
