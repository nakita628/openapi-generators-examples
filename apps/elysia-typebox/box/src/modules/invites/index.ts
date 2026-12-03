import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  InviteSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { InvitesModel } from './model'

export const invites = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    Invite: InviteSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .post('/invites', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: InvitesModel.post_invitesQuery,
    body: InvitesModel.post_invitesBody,
    response: { 200: 'Invite', 400: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Invites'],
      summary: 'Create user invite',
      description:
        'Invites an existing external user to join an enterprise.\n\nThe user must already have a Box account and cannot be\npart of another enterprise. Once invited, the user receives\nan email and is prompted to accept the invitation in\nthe Box web application.\n\nIf `is_auto_roll_in_enabled` is set to `true`, the user does not have to\naccept the invitation and is added to the enterprise automatically after\n14 days. Only unmanaged users can be invited this way. An unmanaged user\nis a free user whose email domain matches one of the enterprise\'s\ndomains. Availability depends on the enterprise\'s plan.\n\nThis method requires the "Manage An Enterprise" scope enabled for\nthe application, which can be enabled within the developer console.',
      operationId: 'post_invites',
    },
  })
  .get('/invites/:invite_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InvitesModel.get_invites_idParams,
    query: InvitesModel.get_invites_idQuery,
    response: { 200: 'Invite', default: 'ClientError' },
    detail: {
      tags: ['Invites'],
      summary: 'Get user invite status',
      description: 'Returns the status of a user invite.',
      operationId: 'get_invites_id',
    },
  })
