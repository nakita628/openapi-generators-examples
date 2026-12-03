import { Elysia } from 'elysia'
import {
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTsSchema,
} from '../../components/schemas'
import { ChatDeleteModel } from './model'

export const chatDelete = new Elysia()
  .model({
    DefsChannel: DefsChannelSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsTs: DefsTsSchema,
  })
  .post('/chat.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ChatDeleteModel.chat_deleteHeaders,
    body: ChatDeleteModel.chat_deleteBody,
    response: {
      200: ChatDeleteModel.chat_deleteResponse200,
      default: ChatDeleteModel.chat_deleteResponsedefault,
    },
    detail: {
      tags: ['chat'],
      description: 'Deletes a message.',
      operationId: 'chat_delete',
      security: [{ slackAuth: ['chat:write:user', 'chat:write:bot'] }],
    },
  })
