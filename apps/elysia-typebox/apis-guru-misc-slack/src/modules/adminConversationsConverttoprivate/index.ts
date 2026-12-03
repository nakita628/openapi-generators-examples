import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsConverttoprivateModel } from './model'

export const adminConversationsConverttoprivate = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.conversations.convertToPrivate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminConversationsConverttoprivateModel.admin_conversations_convertToPrivateHeaders,
    body: AdminConversationsConverttoprivateModel.admin_conversations_convertToPrivateBody,
    response: {
      200: AdminConversationsConverttoprivateModel.admin_conversations_convertToPrivateResponse200,
      default:
        AdminConversationsConverttoprivateModel.admin_conversations_convertToPrivateResponsedefault,
    },
    detail: {
      tags: ['admin.conversations', 'admin'],
      description: 'Convert a public channel to a private channel.',
      operationId: 'admin_conversations_convertToPrivate',
      security: [{ slackAuth: ['admin.conversations:write'] }],
    },
  })
