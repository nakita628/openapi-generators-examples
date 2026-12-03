import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminTeamsListModel } from './model'

export const adminTeamsList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.teams.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdminTeamsListModel.admin_teams_listQuery,
    headers: AdminTeamsListModel.admin_teams_listHeaders,
    response: {
      200: AdminTeamsListModel.admin_teams_listResponse200,
      default: AdminTeamsListModel.admin_teams_listResponsedefault,
    },
    detail: {
      tags: ['admin.teams', 'admin'],
      description: 'List all teams on an Enterprise organization',
      operationId: 'admin_teams_list',
      security: [{ slackAuth: ['admin.teams:read'] }],
    },
  })
