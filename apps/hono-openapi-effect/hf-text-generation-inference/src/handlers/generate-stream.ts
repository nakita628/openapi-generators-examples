import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema, GenerateRequestSchema, StreamResponseSchema } from '../components'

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
          'text/event-stream': {
            schema: resolver(Schema.toStandardSchemaV1(StreamResponseSchema)),
          },
        },
      },
      '422': {
        description: 'Input validation error',
        content: {
          'text/event-stream': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Input validation error', error_type: 'validation' },
          },
        },
      },
      '424': {
        description: 'Generation Error',
        content: {
          'text/event-stream': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Request failed during generation', error_type: 'generation' },
          },
        },
      },
      '429': {
        description: 'Model is overloaded',
        content: {
          'text/event-stream': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Model is overloaded', error_type: 'overloaded' },
          },
        },
      },
      '500': {
        description: 'Incomplete generation',
        content: {
          'text/event-stream': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Incomplete generation', error_type: 'incomplete_generation' },
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(GenerateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
