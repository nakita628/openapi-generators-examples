import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DecodeRequestSchema, DecodeResponseSchema, ErrorResponseSchema } from '../components'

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
          'application/json': { schema: resolver(toStandardSchemaV1(DecodeResponseSchema)) },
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
    },
  }),
  validator('json', toStandardSchemaV1(DecodeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
