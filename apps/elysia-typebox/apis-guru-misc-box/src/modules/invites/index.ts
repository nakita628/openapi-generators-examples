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
    response: { 200: 'Invite', default: 'ClientError' },
    detail: {
      tags: ['Invites'],
      summary: 'Create user invite',
      description:
        'Invites an existing external user to join an enterprise.\n\nThe existing user can not be part of another enterprise and\nmust already have a Box account. Once invited, the user will receive an\nemail and are prompted to accept the invitation within the\nBox web application.\n\nThis method requires the "Manage An Enterprise" scope enabled for\nthe application, which can be enabled within the developer console.',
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
