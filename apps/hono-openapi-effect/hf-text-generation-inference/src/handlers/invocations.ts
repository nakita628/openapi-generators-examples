import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorResponseSchema,
  SagemakerRequestSchema,
  SagemakerResponseSchema,
  SagemakerStreamResponseSchema,
} from '../components'

export const invocationsHandler = new Hono().post(
  '/invocations',
  describeRoute({
    tags: ['Text Generation Inference'],
    summary: 'Generate tokens from Sagemaker request',
    operationId: 'sagemaker_compatibility',
    responses: {
      '200': {
        description: 'Generated Chat Completion',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SagemakerResponseSchema)),
          },
          'text/event-stream': {
            schema: resolver(Schema.toStandardSchemaV1(SagemakerStreamResponseSchema)),
          },
        },
      },
      '422': {
        description: 'Input validation error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Input validation error', error_type: 'validation' },
          },
        },
      },
      '424': {
        description: 'Generation Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Request failed during generation', error_type: 'generation' },
          },
        },
      },
      '429': {
        description: 'Model is overloaded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Model is overloaded', error_type: 'overloaded' },
          },
        },
      },
      '500': {
        description: 'Incomplete generation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'Incomplete generation', error_type: 'incomplete_generation' },
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(SagemakerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
