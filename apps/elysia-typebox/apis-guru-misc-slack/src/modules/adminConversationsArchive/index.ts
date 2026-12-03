import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsArchiveModel } from './model'

export const adminConversationsArchive = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.conversations.archive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminConversationsArchiveModel.admin_conversations_archiveHeaders,
    body: AdminConversationsArchiveModel.admin_conversations_archiveBody,
    response: {
      200: AdminConversationsArchiveModel.admin_conversations_archiveResponse200,
      default: AdminConversationsArchiveModel.admin_conversations_archiveResponsedefault,
    },
    detail: {
      tags: ['admin.conversations', 'admin'],
      description: 'Archive a public or private channel.',
      operationId: 'admin_conversations_archive',
      security: [{ slackAuth: ['admin.conversations:write'] }],
    },
  })
