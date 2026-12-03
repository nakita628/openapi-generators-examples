import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
            'application/json': { schema: resolver(ChatCompletionSchema) },
            'text/event-stream': { schema: resolver(ChatCompletionChunkSchema) },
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
    validator('json', ChatRequestSchema),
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
            'application/json': { schema: resolver(CompletionFinalSchema) },
            'text/event-stream': { schema: resolver(ChunkSchema) },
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
    validator('json', CompletionRequestSchema),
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
          content: { 'application/json': { schema: resolver(ModelInfoSchema) } },
        },
        '404': {
          description: 'Model not found',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
