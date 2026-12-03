import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsSetteamsModel } from './model'

export const adminConversationsSetteams = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.conversations.setTeams', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminConversationsSetteamsModel.admin_conversations_setTeamsHeaders,
    body: AdminConversationsSetteamsModel.admin_conversations_setTeamsBody,
    response: {
      200: AdminConversationsSetteamsModel.admin_conversations_setTeamsResponse200,
      default: AdminConversationsSetteamsModel.admin_conversations_setTeamsResponsedefault,
    },
    detail: {
      tags: ['admin.conversations', 'admin'],
      description:
        'Set the workspaces in an Enterprise grid org that connect to a public or private channel.',
      operationId: 'admin_conversations_setTeams',
      security: [{ slackAuth: ['admin.conversations:write'] }],
    },
  })
