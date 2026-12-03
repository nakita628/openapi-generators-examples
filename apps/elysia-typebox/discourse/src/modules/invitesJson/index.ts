import { Elysia } from 'elysia'
import { InvitesJsonModel } from './model'

export const invitesJson = new Elysia().post('/invites.json', ({ headers, body }) => { throw new Error('Not implemented') }, {
  headers: InvitesJsonModel.createInviteHeaders,
  body: InvitesJsonModel.createInviteBody,
  response: { 200: InvitesJsonModel.createInviteResponse200 },
  detail: { tags: ['Invites'], summary: 'Create an invite', operationId: 'createInvite' },
})
