import { Hono } from 'hono'
import { getInvitationsHandler, deleteInvitationsInvitationIdHandler } from '../routes'

export const invitationsHandler = new Hono()
  .get(
    '/invitations',
    getInvitationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/invitations/:invitationId',
    deleteInvitationsInvitationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
