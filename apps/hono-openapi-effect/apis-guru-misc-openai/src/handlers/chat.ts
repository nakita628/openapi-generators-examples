import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateChatCompletionRequestSchema,
  CreateChatCompletionResponseSchema,
} from '../components'

export const chatHandler = new Hono().post(
  '/chat/completions',
  describeRoute({
    operationId: 'createChatCompletion',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateChatCompletionResponseSchema)),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Creates a completion for the chat message',
    tags: ['OpenAI'],
  }),
  validator('json', Schema.toStandardSchemaV1(CreateChatCompletionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
