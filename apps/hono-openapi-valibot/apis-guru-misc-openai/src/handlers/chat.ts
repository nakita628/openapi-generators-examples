import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
        content: { 'application/json': { schema: resolver(CreateChatCompletionResponseSchema) } },
        description: 'OK',
      },
    },
    summary: 'Creates a completion for the chat message',
    tags: ['OpenAI'],
  }),
  validator('json', CreateChatCompletionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
