import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { UsersResendinviteModel } from './model'

export const usersResendinvite = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/users.resendInvite', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersResendinviteModel.usersResendInviteBody,
    response: {
      200: UsersResendinviteModel.usersResendInviteResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: UsersResendinviteModel.usersResendInviteResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Resend a user invite',
      description:
        'Resend the invitation email to a user who has been invited but has not yet signed in. Only applies to users in the invited state.',
      operationId: 'usersResendInvite',
    },
  })
