import { Hono } from 'hono'
import {
  getInvitationsHandler,
  postInvitationsHandler,
  postInvitationsBulkHandler,
  deleteInvitationsInvitationIdHandler,
  postInvitationsInvitationIdRevokeHandler,
} from '../routes'

export const invitationsHandler = new Hono()
  .get(
    '/invitations',
    getInvitationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invitations',
    postInvitationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invitations/bulk',
    postInvitationsBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/invitations/:invitation_id',
    deleteInvitationsInvitationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invitations/:invitation_id/revoke',
    postInvitationsInvitationIdRevokeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
