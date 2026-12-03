import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsInviteModel } from './model'

export const adminConversationsInvite = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.conversations.invite', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminConversationsInviteModel.admin_conversations_inviteHeaders,
    body: AdminConversationsInviteModel.admin_conversations_inviteBody,
    response: {
      200: AdminConversationsInviteModel.admin_conversations_inviteResponse200,
      default: AdminConversationsInviteModel.admin_conversations_inviteResponsedefault,
    },
    detail: {
      tags: ['admin.conversations', 'admin'],
      description: 'Invite a user to a public or private channel.',
      operationId: 'admin_conversations_invite',
      security: [{ slackAuth: ['admin.conversations:write'] }],
    },
  })
