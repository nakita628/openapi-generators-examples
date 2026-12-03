import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminUsersSessionInvalidateModel } from './model'

export const adminUsersSessionInvalidate = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.users.session.invalidate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminUsersSessionInvalidateModel.admin_users_session_invalidateHeaders,
    body: AdminUsersSessionInvalidateModel.admin_users_session_invalidateBody,
    response: {
      200: AdminUsersSessionInvalidateModel.admin_users_session_invalidateResponse200,
      default: AdminUsersSessionInvalidateModel.admin_users_session_invalidateResponsedefault,
    },
    detail: {
      tags: ['admin.users.session', 'admin'],
      description: 'Invalidate a single session for a user by session_id',
      operationId: 'admin_users_session_invalidate',
      security: [{ slackAuth: ['admin.users:write'] }],
    },
  })
