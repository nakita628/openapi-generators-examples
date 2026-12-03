import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ChatCompletionSchema,
  ChatCompletionChunkSchema,
  ChatRequestSchema,
  ChunkSchema,
  CompletionFinalSchema,
  CompletionRequestSchema,
  ErrorResponseSchema,
  ModelInfoSchema,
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

export const v1Handler = new Hono()
  .post(
    '/v1/chat/completions',
    describeRoute({
      tags: ['Text Generation Inference'],
      summary: 'Generate tokens',
      operationId: 'chat_completions',
      responses: {
        '200': {
          description: 'Generated Chat Completion',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ChatCompletionSchema)) },
            'text/event-stream': {
              schema: resolver(toStandardSchemaV1(ChatCompletionChunkSchema)),
            },
          },
        },
        '422': {
          description: 'Input validation error',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              example: { error: 'Input validation error', error_type: 'validation' },
            },
          },
        },
        '424': {
          description: 'Generation Error',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              example: { error: 'Request failed during generation', error_type: 'generation' },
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
        '500': {
          description: 'Incomplete generation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              example: { error: 'Incomplete generation', error_type: 'incomplete_generation' },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ChatRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/completions',
    describeRoute({
      tags: ['Text Generation Inference'],
      summary: 'Generate tokens',
      operationId: 'completions',
      responses: {
        '200': {
          description: 'Generated Chat Completion',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CompletionFinalSchema)) },
            'text/event-stream': { schema: resolver(toStandardSchemaV1(ChunkSchema)) },
          },
        },
        '422': {
          description: 'Input validation error',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              example: { error: 'Input validation error', error_type: 'validation' },
            },
          },
        },
        '424': {
          description: 'Generation Error',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              example: { error: 'Request failed during generation', error_type: 'generation' },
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
        '500': {
          description: 'Incomplete generation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              example: { error: 'Incomplete generation', error_type: 'incomplete_generation' },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/models',
    describeRoute({
      tags: ['Text Generation Inference'],
      summary: 'Get model info',
      operationId: 'openai_get_model_info',
      responses: {
        '200': {
          description: 'Served model info',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModelInfoSchema)) },
          },
        },
        '404': {
          description: 'Model not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
