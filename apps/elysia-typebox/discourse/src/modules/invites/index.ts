import { Elysia } from 'elysia'
import { InvitesModel } from './model'

export const invites = new Elysia().post(
  '/invites/create-multiple.json',
  ({ headers, body }) => { throw new Error('Not implemented') },
  {
    headers: InvitesModel.createMultipleInvitesHeaders,
    body: InvitesModel.createMultipleInvitesBody,
    response: { 200: InvitesModel.createMultipleInvitesResponse200 },
    detail: {
      tags: ['Invites'],
      summary: 'Create multiple invites',
      operationId: 'createMultipleInvites',
    },
  },
)
