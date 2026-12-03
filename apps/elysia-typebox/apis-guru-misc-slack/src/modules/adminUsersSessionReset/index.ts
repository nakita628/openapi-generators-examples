import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminUsersSessionResetModel } from './model'

export const adminUsersSessionReset = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.users.session.reset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminUsersSessionResetModel.admin_users_session_resetHeaders,
    body: AdminUsersSessionResetModel.admin_users_session_resetBody,
    response: {
      200: AdminUsersSessionResetModel.admin_users_session_resetResponse200,
      default: AdminUsersSessionResetModel.admin_users_session_resetResponsedefault,
    },
    detail: {
      tags: ['admin.users.session', 'admin'],
      description: 'Wipes all valid sessions on all devices for a given user',
      operationId: 'admin_users_session_reset',
      security: [{ slackAuth: ['admin.users:write'] }],
    },
  })
