import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponseSchema, GenerateRequestSchema, TokenizeResponseSchema } from '../components'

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
          'application/json': { schema: resolver(toStandardSchemaV1(TokenizeResponseSchema)) },
        },
      },
      '404': {
        description: 'No tokenizer found',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'No fast tokenizer available' },
          },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(GenerateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
