import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminTeamsAdminsListModel } from './model'

export const adminTeamsAdminsList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.teams.admins.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminTeamsAdminsListModel.admin_teams_admins_listQuery,
    response: {
      200: AdminTeamsAdminsListModel.admin_teams_admins_listResponse200,
      default: AdminTeamsAdminsListModel.admin_teams_admins_listResponsedefault,
    },
    detail: {
      tags: ['admin.teams.admins', 'admin'],
      description: 'List all of the admins on a given workspace.',
      operationId: 'admin_teams_admins_list',
      security: [{ slackAuth: ['admin.teams:read'] }],
    },
  })
