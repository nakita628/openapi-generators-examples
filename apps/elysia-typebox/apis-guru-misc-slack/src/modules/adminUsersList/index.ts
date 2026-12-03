import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminUsersListModel } from './model'

export const adminUsersList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.users.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdminUsersListModel.admin_users_listQuery,
    headers: AdminUsersListModel.admin_users_listHeaders,
    response: {
      200: AdminUsersListModel.admin_users_listResponse200,
      default: AdminUsersListModel.admin_users_listResponsedefault,
    },
    detail: {
      tags: ['admin.users', 'admin'],
      description: 'List users on a workspace',
      operationId: 'admin_users_list',
      security: [{ slackAuth: ['admin.users:read'] }],
    },
  })
