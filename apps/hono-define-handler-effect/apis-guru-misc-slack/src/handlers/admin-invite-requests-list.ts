import { Hono } from 'hono'
import { getAdminInviteRequestsListHandler } from '../routes'

export const adminInviteRequestsListHandler = new Hono().get(
  '/admin.inviteRequests.list',
  getAdminInviteRequestsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
