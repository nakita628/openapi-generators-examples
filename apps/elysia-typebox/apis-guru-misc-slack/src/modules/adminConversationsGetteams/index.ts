import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsTeamSchema } from '../../components/schemas'
import { AdminConversationsGetteamsModel } from './model'

export const adminConversationsGetteams = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema, DefsTeam: DefsTeamSchema })
  .get('/admin.conversations.getTeams', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdminConversationsGetteamsModel.admin_conversations_getTeamsQuery,
    headers: AdminConversationsGetteamsModel.admin_conversations_getTeamsHeaders,
    response: {
      200: AdminConversationsGetteamsModel.admin_conversations_getTeamsResponse200,
      default: AdminConversationsGetteamsModel.admin_conversations_getTeamsResponsedefault,
    },
    detail: {
      tags: ['admin.conversations', 'admin'],
      description:
        'Get all the workspaces a given public or private channel is connected to within this Enterprise org.',
      operationId: 'admin_conversations_getTeams',
      security: [{ slackAuth: ['admin.conversations:read'] }],
    },
  })
