import { Elysia } from 'elysia'
import { DefsChannelIdSchema, DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ChatScheduledmessagesListModel } from './model'

export const chatScheduledmessagesList = new Elysia()
  .model({
    DefsChannelId: DefsChannelIdSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
  })
  .get('/chat.scheduledMessages.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ChatScheduledmessagesListModel.chat_scheduledMessages_listQuery,
    headers: ChatScheduledmessagesListModel.chat_scheduledMessages_listHeaders,
    response: {
      200: ChatScheduledmessagesListModel.chat_scheduledMessages_listResponse200,
      default: ChatScheduledmessagesListModel.chat_scheduledMessages_listResponsedefault,
    },
    detail: {
      tags: ['chat.scheduledMessages', 'chat'],
      description: 'Returns a list of scheduled messages.',
      operationId: 'chat_scheduledMessages_list',
      security: [{ slackAuth: ['none'] }],
    },
  })
