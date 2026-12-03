import { Elysia } from 'elysia'
import {
  CreateCompletionRequestSchema,
  CreateCompletionResponseSchema,
} from '../../components/schemas'
import { CompletionsModel } from './model'

export const completions = new Elysia()
  .model({
    CreateCompletionRequest: CreateCompletionRequestSchema,
    CreateCompletionResponse: CreateCompletionResponseSchema,
  })
  .post('/completions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCompletionRequest',
    response: { 200: 'CreateCompletionResponse' },
    detail: {
      tags: ['OpenAI'],
      summary: 'Creates a completion for the provided prompt and parameters',
      operationId: 'createCompletion',
    },
  })
