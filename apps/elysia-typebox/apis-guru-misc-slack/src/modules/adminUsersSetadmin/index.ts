import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminUsersSetadminModel } from './model'

export const adminUsersSetadmin = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.users.setAdmin', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminUsersSetadminModel.admin_users_setAdminHeaders,
    body: AdminUsersSetadminModel.admin_users_setAdminBody,
    response: {
      200: AdminUsersSetadminModel.admin_users_setAdminResponse200,
      default: AdminUsersSetadminModel.admin_users_setAdminResponsedefault,
    },
    detail: {
      tags: ['admin.users', 'admin'],
      description: 'Set an existing guest, regular user, or owner to be an admin user.',
      operationId: 'admin_users_setAdmin',
      security: [{ slackAuth: ['admin.users:write'] }],
    },
  })
