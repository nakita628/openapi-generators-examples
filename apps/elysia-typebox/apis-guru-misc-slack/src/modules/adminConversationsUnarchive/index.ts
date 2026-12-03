import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsUnarchiveModel } from './model'

export const adminConversationsUnarchive = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.conversations.unarchive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminConversationsUnarchiveModel.admin_conversations_unarchiveHeaders,
    body: AdminConversationsUnarchiveModel.admin_conversations_unarchiveBody,
    response: {
      200: AdminConversationsUnarchiveModel.admin_conversations_unarchiveResponse200,
      default: AdminConversationsUnarchiveModel.admin_conversations_unarchiveResponsedefault,
    },
    detail: {
      tags: ['admin.conversations', 'admin'],
      description: 'Unarchive a public or private channel.',
      operationId: 'admin_conversations_unarchive',
      security: [{ slackAuth: ['admin.conversations:write'] }],
    },
  })
