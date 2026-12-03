import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ChatRequestSchema, ChatTokenizeResponseSchema, ErrorResponseSchema } from '../components'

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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ChatTokenizeResponseSchema)),
          },
        },
      },
      '404': {
        description: 'Failed to tokenize ChatRequest',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(ChatRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
