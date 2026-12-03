import { Hono } from 'hono'
import { postInvitationsListHandler } from '../routes'

export const invitationsHandler = new Hono().post(
  '/invitations/list',
  postInvitationsListHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
