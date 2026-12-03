import { Elysia } from 'elysia'
import { DeploymentsModel } from './model'

export const deployments = new Elysia().post(
  '/deployments/:deployment-id/chat/completions',
  ({ params, query, body }) => { throw new Error('Not implemented') },
  {
    params: DeploymentsModel.ChatCompletions_CreateParams,
    query: DeploymentsModel.ChatCompletions_CreateQuery,
    body: DeploymentsModel.ChatCompletions_CreateBody,
    response: { 200: DeploymentsModel.ChatCompletions_CreateResponse200 },
    detail: {
      tags: [],
      summary: 'Creates a completion for the chat message',
      operationId: 'ChatCompletions_Create',
    },
  },
)
