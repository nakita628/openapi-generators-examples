import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminUsersAssignModel } from './model'

export const adminUsersAssign = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.users.assign', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminUsersAssignModel.admin_users_assignHeaders,
    body: AdminUsersAssignModel.admin_users_assignBody,
    response: {
      200: AdminUsersAssignModel.admin_users_assignResponse200,
      default: AdminUsersAssignModel.admin_users_assignResponsedefault,
    },
    detail: {
      tags: ['admin.users', 'admin'],
      description: 'Add an Enterprise user to a workspace.',
      operationId: 'admin_users_assign',
      security: [{ slackAuth: ['admin.users:write'] }],
    },
  })
