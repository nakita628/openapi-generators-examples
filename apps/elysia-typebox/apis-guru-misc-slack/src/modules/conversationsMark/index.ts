import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ConversationsMarkModel } from './model'

export const conversationsMark = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/conversations.mark', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ConversationsMarkModel.conversations_markHeaders,
    body: ConversationsMarkModel.conversations_markBody,
    response: {
      200: ConversationsMarkModel.conversations_markResponse200,
      default: ConversationsMarkModel.conversations_markResponsedefault,
    },
    detail: {
      tags: ['conversations'],
      description: 'Sets the read cursor in a channel.',
      operationId: 'conversations_mark',
      security: [{ slackAuth: ['channels:write', 'groups:write', 'im:write', 'mpim:write'] }],
    },
  })
