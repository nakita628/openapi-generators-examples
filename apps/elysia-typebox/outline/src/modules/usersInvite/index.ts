import { Elysia } from 'elysia'
import { ErrorSchema, InviteSchema, UserSchema, UserRoleSchema } from '../../components/schemas'
import { UsersInviteModel } from './model'

export const usersInvite = new Elysia()
  .model({ Error: ErrorSchema, Invite: InviteSchema, User: UserSchema, UserRole: UserRoleSchema })
  .post('/users.invite', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersInviteModel.usersInviteBody,
    response: {
      200: UsersInviteModel.usersInviteResponse200,
      401: 'Error',
      403: 'Error',
      429: UsersInviteModel.usersInviteResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Invite users',
      description:
        'Send email invitations to one or more users to join the workspace. Invitations include a link to create an account and join the workspace.',
      operationId: 'usersInvite',
    },
  })
