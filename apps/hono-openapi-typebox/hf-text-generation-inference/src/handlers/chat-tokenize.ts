import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ChatRequestSchema, ChatTokenizeResponseSchema, ErrorResponseSchema } from '../components'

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

export const chatTokenizeHandler = new Hono().post(
  '/chat_tokenize',
  describeRoute({
    tags: ['Text Generation Inference'],
    summary: 'Template and tokenize ChatRequest',
    operationId: 'get_chat_tokenize',
    responses: {
      '200': {
        description: 'Templated and tokenized ChatRequest',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ChatTokenizeResponseSchema)) },
        },
      },
      '404': {
        description: 'Failed to tokenize ChatRequest',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(ChatRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
