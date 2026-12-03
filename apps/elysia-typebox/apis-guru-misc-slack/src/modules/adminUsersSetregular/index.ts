import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminUsersSetregularModel } from './model'

export const adminUsersSetregular = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.users.setRegular', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminUsersSetregularModel.admin_users_setRegularHeaders,
    body: AdminUsersSetregularModel.admin_users_setRegularBody,
    response: {
      200: AdminUsersSetregularModel.admin_users_setRegularResponse200,
      default: AdminUsersSetregularModel.admin_users_setRegularResponsedefault,
    },
    detail: {
      tags: ['admin.users', 'admin'],
      description: 'Set an existing guest user, admin user, or owner to be a regular user.',
      operationId: 'admin_users_setRegular',
      security: [{ slackAuth: ['admin.users:write'] }],
    },
  })
