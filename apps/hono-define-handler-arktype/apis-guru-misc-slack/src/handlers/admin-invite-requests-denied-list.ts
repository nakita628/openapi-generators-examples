import { Hono } from 'hono'
import { getAdminInviteRequestsDeniedListHandler } from '../routes'

export const adminInviteRequestsDeniedListHandler = new Hono().get(
  '/admin.inviteRequests.denied.list',
  getAdminInviteRequestsDeniedListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
