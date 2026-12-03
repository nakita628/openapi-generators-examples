import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminTeamsCreateModel } from './model'

export const adminTeamsCreate = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.teams.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminTeamsCreateModel.admin_teams_createHeaders,
    body: AdminTeamsCreateModel.admin_teams_createBody,
    response: {
      200: AdminTeamsCreateModel.admin_teams_createResponse200,
      default: AdminTeamsCreateModel.admin_teams_createResponsedefault,
    },
    detail: {
      tags: ['admin.teams', 'admin'],
      description: 'Create an Enterprise team.',
      operationId: 'admin_teams_create',
      security: [{ slackAuth: ['admin.teams:write'] }],
    },
  })
