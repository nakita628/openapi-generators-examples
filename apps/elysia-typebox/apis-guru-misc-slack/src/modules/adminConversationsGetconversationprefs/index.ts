import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsGetconversationprefsModel } from './model'

export const adminConversationsGetconversationprefs = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.conversations.getConversationPrefs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      AdminConversationsGetconversationprefsModel.admin_conversations_getConversationPrefsQuery,
    headers:
      AdminConversationsGetconversationprefsModel.admin_conversations_getConversationPrefsHeaders,
    response: {
      200: AdminConversationsGetconversationprefsModel.admin_conversations_getConversationPrefsResponse200,
      default:
        AdminConversationsGetconversationprefsModel.admin_conversations_getConversationPrefsResponsedefault,
    },
    detail: {
      tags: ['admin.conversations', 'admin'],
      description: 'Get conversation preferences for a public or private channel.',
      operationId: 'admin_conversations_getConversationPrefs',
      security: [{ slackAuth: ['admin.conversations:read'] }],
    },
  })
