import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsSetconversationprefsModel } from './model'

export const adminConversationsSetconversationprefs = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.conversations.setConversationPrefs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      AdminConversationsSetconversationprefsModel.admin_conversations_setConversationPrefsHeaders,
    body: AdminConversationsSetconversationprefsModel.admin_conversations_setConversationPrefsBody,
    response: {
      200: AdminConversationsSetconversationprefsModel.admin_conversations_setConversationPrefsResponse200,
      default:
        AdminConversationsSetconversationprefsModel.admin_conversations_setConversationPrefsResponsedefault,
    },
    detail: {
      tags: ['admin.conversations', 'admin'],
      description: 'Set the posting permissions for a public or private channel.',
      operationId: 'admin_conversations_setConversationPrefs',
      security: [{ slackAuth: ['admin.conversations:write'] }],
    },
  })
