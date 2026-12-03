import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponseSchema, GenerateRequestSchema, StreamResponseSchema } from '../components'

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

export const generateStreamHandler = new Hono().post(
  '/generate_stream',
  describeRoute({
    tags: ['Text Generation Inference'],
    summary: 'Generate a stream of token using Server-Sent Events',
    operationId: 'generate_stream',
    responses: {
      '200': {
        description: 'Generated Text',
        content: {
          'text/event-stream': { schema: resolver(toStandardSchemaV1(StreamResponseSchema)) },
        },
      },
      '422': {
        description: 'Input validation error',
        content: {
          'text/event-stream': {
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Input validation error', error_type: 'validation' },
          },
        },
      },
      '424': {
        description: 'Generation Error',
        content: {
          'text/event-stream': {
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Request failed during generation', error_type: 'generation' },
          },
        },
      },
      '429': {
        description: 'Model is overloaded',
        content: {
          'text/event-stream': {
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Model is overloaded', error_type: 'overloaded' },
          },
        },
      },
      '500': {
        description: 'Incomplete generation',
        content: {
          'text/event-stream': {
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Incomplete generation', error_type: 'incomplete_generation' },
          },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(GenerateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
