import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsDeleteModel } from './model'

export const adminConversationsDelete = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.conversations.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminConversationsDeleteModel.admin_conversations_deleteHeaders,
    body: AdminConversationsDeleteModel.admin_conversations_deleteBody,
    response: {
      200: AdminConversationsDeleteModel.admin_conversations_deleteResponse200,
      default: AdminConversationsDeleteModel.admin_conversations_deleteResponsedefault,
    },
    detail: {
      tags: ['admin.conversations', 'admin'],
      description: 'Delete a public or private channel.',
      operationId: 'admin_conversations_delete',
      security: [{ slackAuth: ['admin.conversations:write'] }],
    },
  })
