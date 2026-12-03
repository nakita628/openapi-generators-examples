import { Elysia } from 'elysia'
import { InviteLinkModel } from './model'

export const inviteLink = new Elysia()
  .post('/:Version/:group_id/invite_link', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InviteLinkModel.createGroupInviteLinkParams,
    headers: InviteLinkModel.createGroupInviteLinkHeaders,
    body: InviteLinkModel.createGroupInviteLinkBody,
    response: { 200: InviteLinkModel.createGroupInviteLinkResponse200 },
    detail: {
      tags: [],
      summary: 'Create Group Invite Link',
      description: 'Create a new group invite link',
      operationId: 'createGroupInviteLink',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/:Version/:group_id/invite_link', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InviteLinkModel.deleteGroupInviteLinkParams,
    headers: InviteLinkModel.deleteGroupInviteLinkHeaders,
    body: InviteLinkModel.deleteGroupInviteLinkBody,
    response: { 200: InviteLinkModel.deleteGroupInviteLinkResponse200 },
    detail: {
      tags: [],
      summary: 'Delete Group Invite Link',
      description: 'Delete an existing group invite link',
      operationId: 'deleteGroupInviteLink',
      security: [{ bearerAuth: [] }],
    },
  })
