import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsRenameModel } from './model'

export const adminConversationsRename = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.conversations.rename', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminConversationsRenameModel.admin_conversations_renameHeaders,
    body: AdminConversationsRenameModel.admin_conversations_renameBody,
    response: {
      200: AdminConversationsRenameModel.admin_conversations_renameResponse200,
      default: AdminConversationsRenameModel.admin_conversations_renameResponsedefault,
    },
    detail: {
      tags: ['admin.conversations', 'admin'],
      description: 'Rename a public or private channel.',
      operationId: 'admin_conversations_rename',
      security: [{ slackAuth: ['admin.conversations:write'] }],
    },
  })
