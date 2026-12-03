import { Elysia } from 'elysia'
import { ResultSchema, SearchRequestSchema } from '../../components/schemas'
import { AiAlphaSearchMessagesModel } from './model'

export const aiAlphaSearchMessages = new Elysia()
  .model({ Result: ResultSchema, SearchRequest: SearchRequestSchema })
  .post('/ai.alpha.search.messages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchRequest',
    response: { 200: AiAlphaSearchMessagesModel.ai_alpha_search_messagesResponse200 },
    detail: {
      tags: [],
      description: 'Search for messages matching a query',
      operationId: 'ai_alpha_search_messages',
    },
  })
