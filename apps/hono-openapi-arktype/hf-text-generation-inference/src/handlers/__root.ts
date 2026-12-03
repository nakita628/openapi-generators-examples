import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CompatGenerateRequestSchema,
  ErrorResponseSchema,
  GenerateResponseSchema,
  StreamResponseSchema,
} from '../components'

export const rootHandler = new Hono().post(
  '/',
  describeRoute({
    tags: ['Text Generation Inference'],
    summary: 'Generate tokens if `stream == false` or a stream of token if `stream == true`',
    operationId: 'compat_generate',
    responses: {
      '200': {
        description: 'Generated Text',
        content: {
          'application/json': { schema: resolver(type(GenerateResponseSchema).array()) },
          'text/event-stream': { schema: resolver(StreamResponseSchema) },
        },
      },
      '422': {
        description: 'Input validation error',
        content: {
          'application/json': {
            schema: resolver(ErrorResponseSchema),
            example: { error: 'Input validation error', error_type: 'validation' },
          },
        },
      },
      '424': {
        description: 'Generation Error',
        content: {
          'application/json': {
            schema: resolver(ErrorResponseSchema),
            example: { error: 'Request failed during generation', error_type: 'generation' },
          },
        },
      },
      '429': {
        description: 'Model is overloaded',
        content: {
          'application/json': {
            schema: resolver(ErrorResponseSchema),
            example: { error: 'Model is overloaded', error_type: 'overloaded' },
          },
        },
      },
      '500': {
        description: 'Incomplete generation',
        content: {
          'application/json': {
            schema: resolver(ErrorResponseSchema),
            example: { error: 'Incomplete generation', error_type: 'incomplete_generation' },
          },
        },
      },
    },
  }),
  validator('json', CompatGenerateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
