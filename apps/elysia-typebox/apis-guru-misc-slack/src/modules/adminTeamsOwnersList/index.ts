import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminTeamsOwnersListModel } from './model'

export const adminTeamsOwnersList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.teams.owners.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminTeamsOwnersListModel.admin_teams_owners_listQuery,
    response: {
      200: AdminTeamsOwnersListModel.admin_teams_owners_listResponse200,
      default: AdminTeamsOwnersListModel.admin_teams_owners_listResponsedefault,
    },
    detail: {
      tags: ['admin.teams.owners', 'admin'],
      description: 'List all of the owners on a given workspace.',
      operationId: 'admin_teams_owners_list',
      security: [{ slackAuth: ['admin.teams:read'] }],
    },
  })
