import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { ErrorResponseSchema, GenerateRequestSchema, GenerateResponseSchema } from '../components'

export const generateHandler = new Hono().post(
  '/generate',
  describeRoute({
    tags: ['Text Generation Inference'],
    summary: 'Generate tokens',
    operationId: 'generate',
    responses: {
      '200': {
        description: 'Generated Text',
        content: { 'application/json': { schema: resolver(GenerateResponseSchema) } },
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
  validator('json', GenerateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
