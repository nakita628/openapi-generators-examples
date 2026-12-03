import { Elysia } from 'elysia'
import {
  ChatCompletionRequestMessageSchema,
  ChatCompletionResponseMessageSchema,
  CreateChatCompletionRequestSchema,
  CreateChatCompletionResponseSchema,
} from '../../components/schemas'
import { ChatModel } from './model'

export const chat = new Elysia()
  .model({
    ChatCompletionRequestMessage: ChatCompletionRequestMessageSchema,
    ChatCompletionResponseMessage: ChatCompletionResponseMessageSchema,
    CreateChatCompletionRequest: CreateChatCompletionRequestSchema,
    CreateChatCompletionResponse: CreateChatCompletionResponseSchema,
  })
  .post('/chat/completions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateChatCompletionRequest',
    response: { 200: 'CreateChatCompletionResponse' },
    detail: {
      tags: ['OpenAI'],
      summary: 'Creates a completion for the chat message',
      operationId: 'createChatCompletion',
    },
  })
