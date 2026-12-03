import { Elysia, t } from 'elysia'
import { ErrorSchema, UserInviteSchema } from '../../components/schemas'
import { UserInvitesModel } from './model'

export const userInvites = new Elysia()
  .model({ Error: ErrorSchema, UserInvite: UserInviteSchema })
  .get('/user-invites/:userInviteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserInvitesModel.getUserInviteParams,
    response: { 200: 'UserInvite', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['UserInvites'],
      summary: 'Get a user invite',
      description: 'Retrieve a specific user invite.\n',
      operationId: 'getUserInvite',
    },
  })
  .delete('/user-invites/:userInviteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserInvitesModel.deleteUserInviteParams,
    response: { 200: t.Void(), 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['UserInvites'],
      summary: 'Delete a user invite',
      description:
        'Deletes a specific user invite.\n\n> ⓘ Only permitted for user-owned keys, because invites require an inviting user.\n',
      operationId: 'deleteUserInvite',
    },
  })
  .post('/user-invites/:userInviteId/resend', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserInvitesModel.resendUserInviteParams,
    response: { 200: t.Void(), 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['UserInvites'],
      summary: 'Resend a user invite',
      description:
        'Resend a user invite by email. You can only use this if the specified invite\nwas originally created with an email specified.\nRefer to [creating user invites for a tailnet](#tag/userinvites/post/tailnet/{tailnet}/user-invites).\n\nNote: Invite resends are rate limited to one per minute.\n\n> ⓘ Only permitted for user-owned keys, because invites require an inviting user.\n',
      operationId: 'resendUserInvite',
    },
  })
