import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminUsersRemoveModel } from './model'

export const adminUsersRemove = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.users.remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminUsersRemoveModel.admin_users_removeHeaders,
    body: AdminUsersRemoveModel.admin_users_removeBody,
    response: {
      200: AdminUsersRemoveModel.admin_users_removeResponse200,
      default: AdminUsersRemoveModel.admin_users_removeResponsedefault,
    },
    detail: {
      tags: ['admin.users', 'admin'],
      description: 'Remove a user from a workspace.',
      operationId: 'admin_users_remove',
      security: [{ slackAuth: ['admin.users:write'] }],
    },
  })
