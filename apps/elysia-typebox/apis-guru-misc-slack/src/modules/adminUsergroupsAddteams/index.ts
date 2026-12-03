import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminUsergroupsAddteamsModel } from './model'

export const adminUsergroupsAddteams = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.usergroups.addTeams', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminUsergroupsAddteamsModel.admin_usergroups_addTeamsHeaders,
    body: AdminUsergroupsAddteamsModel.admin_usergroups_addTeamsBody,
    response: {
      200: AdminUsergroupsAddteamsModel.admin_usergroups_addTeamsResponse200,
      default: AdminUsergroupsAddteamsModel.admin_usergroups_addTeamsResponsedefault,
    },
    detail: {
      tags: ['admin.usergroups', 'admin'],
      description: 'Associate one or more default workspaces with an organization-wide IDP group.',
      operationId: 'admin_usergroups_addTeams',
      security: [{ slackAuth: ['admin.teams:write'] }],
    },
  })
