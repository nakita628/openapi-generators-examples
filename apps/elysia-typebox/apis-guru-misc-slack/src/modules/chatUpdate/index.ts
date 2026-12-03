import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ChatUpdateModel } from './model'

export const chatUpdate = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/chat.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ChatUpdateModel.chat_updateHeaders,
    body: ChatUpdateModel.chat_updateBody,
    response: {
      200: ChatUpdateModel.chat_updateResponse200,
      default: ChatUpdateModel.chat_updateResponsedefault,
    },
    detail: {
      tags: ['chat'],
      description: 'Updates a message.',
      operationId: 'chat_update',
      security: [{ slackAuth: ['chat:write:user', 'chat:write:bot'] }],
    },
  })
