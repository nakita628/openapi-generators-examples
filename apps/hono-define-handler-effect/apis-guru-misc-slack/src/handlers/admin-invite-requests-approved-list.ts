import { Hono } from 'hono'
import { getAdminInviteRequestsApprovedListHandler } from '../routes'

export const adminInviteRequestsApprovedListHandler = new Hono().get(
  '/admin.inviteRequests.approved.list',
  getAdminInviteRequestsApprovedListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
