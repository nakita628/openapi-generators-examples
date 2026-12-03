import { Hono } from 'hono'
import { postAdminInviteRequestsDenyHandler } from '../routes'

export const adminInviteRequestsDenyHandler = new Hono().post(
  '/admin.inviteRequests.deny',
  postAdminInviteRequestsDenyHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
