import { Elysia } from 'elysia'
import { DefsChannelIdSchema, DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsCreateModel } from './model'

export const adminConversationsCreate = new Elysia()
  .model({
    DefsChannelId: DefsChannelIdSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
  })
  .post('/admin.conversations.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminConversationsCreateModel.admin_conversations_createHeaders,
    body: AdminConversationsCreateModel.admin_conversations_createBody,
    response: {
      200: AdminConversationsCreateModel.admin_conversations_createResponse200,
      default: AdminConversationsCreateModel.admin_conversations_createResponsedefault,
    },
    detail: {
      tags: ['admin.conversations', 'admin'],
      description: 'Create a public or private channel-based conversation.',
      operationId: 'admin_conversations_create',
      security: [{ slackAuth: ['admin.conversations:write'] }],
    },
  })
