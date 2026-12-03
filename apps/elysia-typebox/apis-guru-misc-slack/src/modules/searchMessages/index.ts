import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { SearchMessagesModel } from './model'

export const searchMessages = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/search.messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchMessagesModel.search_messagesQuery,
    response: {
      200: SearchMessagesModel.search_messagesResponse200,
      default: SearchMessagesModel.search_messagesResponsedefault,
    },
    detail: {
      tags: ['search'],
      description: 'Searches for messages matching a query.',
      operationId: 'search_messages',
      security: [{ slackAuth: ['search:read'] }],
    },
  })
