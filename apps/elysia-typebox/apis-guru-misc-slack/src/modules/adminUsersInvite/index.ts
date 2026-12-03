import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminUsersInviteModel } from './model'

export const adminUsersInvite = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.users.invite', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminUsersInviteModel.admin_users_inviteHeaders,
    body: AdminUsersInviteModel.admin_users_inviteBody,
    response: {
      200: AdminUsersInviteModel.admin_users_inviteResponse200,
      default: AdminUsersInviteModel.admin_users_inviteResponsedefault,
    },
    detail: {
      tags: ['admin.users', 'admin'],
      description: 'Invite a user to a workspace.',
      operationId: 'admin_users_invite',
      security: [{ slackAuth: ['admin.users:write'] }],
    },
  })
