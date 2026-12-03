import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminUsersSetexpirationModel } from './model'

export const adminUsersSetexpiration = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.users.setExpiration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminUsersSetexpirationModel.admin_users_setExpirationHeaders,
    body: AdminUsersSetexpirationModel.admin_users_setExpirationBody,
    response: {
      200: AdminUsersSetexpirationModel.admin_users_setExpirationResponse200,
      default: AdminUsersSetexpirationModel.admin_users_setExpirationResponsedefault,
    },
    detail: {
      tags: ['admin.users', 'admin'],
      description: 'Set an expiration for a guest user',
      operationId: 'admin_users_setExpiration',
      security: [{ slackAuth: ['admin.users:write'] }],
    },
  })
