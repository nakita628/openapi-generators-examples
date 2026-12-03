import { Elysia } from 'elysia'
import {
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTsSchema,
} from '../../components/schemas'
import { ChatMemessageModel } from './model'

export const chatMemessage = new Elysia()
  .model({
    DefsChannel: DefsChannelSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsTs: DefsTsSchema,
  })
  .post('/chat.meMessage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ChatMemessageModel.chat_meMessageHeaders,
    body: ChatMemessageModel.chat_meMessageBody,
    response: {
      200: ChatMemessageModel.chat_meMessageResponse200,
      default: ChatMemessageModel.chat_meMessageResponsedefault,
    },
    detail: {
      tags: ['chat'],
      description: 'Share a me message into a channel.',
      operationId: 'chat_meMessage',
      security: [{ slackAuth: ['chat:write:user', 'chat:write:bot'] }],
    },
  })
