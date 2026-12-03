import { Hono } from 'hono'
import {
  getShareInvitationsHandler,
  patchShareInvitationsShareInvitationIdHandler,
} from '../routes'

export const shareInvitationsHandler = new Hono()
  .get(
    '/shareInvitations',
    getShareInvitationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/shareInvitations/:ShareInvitationId',
    patchShareInvitationsShareInvitationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
