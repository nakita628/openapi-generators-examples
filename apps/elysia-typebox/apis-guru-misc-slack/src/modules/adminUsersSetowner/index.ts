import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminUsersSetownerModel } from './model'

export const adminUsersSetowner = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.users.setOwner', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminUsersSetownerModel.admin_users_setOwnerHeaders,
    body: AdminUsersSetownerModel.admin_users_setOwnerBody,
    response: {
      200: AdminUsersSetownerModel.admin_users_setOwnerResponse200,
      default: AdminUsersSetownerModel.admin_users_setOwnerResponsedefault,
    },
    detail: {
      tags: ['admin.users', 'admin'],
      description: 'Set an existing guest, regular user, or admin user to be a workspace owner.',
      operationId: 'admin_users_setOwner',
      security: [{ slackAuth: ['admin.users:write'] }],
    },
  })
