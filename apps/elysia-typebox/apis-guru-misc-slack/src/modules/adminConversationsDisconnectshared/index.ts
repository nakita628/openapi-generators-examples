import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsDisconnectsharedModel } from './model'

export const adminConversationsDisconnectshared = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.conversations.disconnectShared', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminConversationsDisconnectsharedModel.admin_conversations_disconnectSharedHeaders,
    body: AdminConversationsDisconnectsharedModel.admin_conversations_disconnectSharedBody,
    response: {
      200: AdminConversationsDisconnectsharedModel.admin_conversations_disconnectSharedResponse200,
      default:
        AdminConversationsDisconnectsharedModel.admin_conversations_disconnectSharedResponsedefault,
    },
    detail: {
      tags: ['admin.conversations', 'admin'],
      description: 'Disconnect a connected channel from one or more workspaces.',
      operationId: 'admin_conversations_disconnectShared',
      security: [{ slackAuth: ['admin.conversations:write'] }],
    },
  })
