import { Hono } from 'hono'
import { postAdminInviteRequestsApproveHandler } from '../routes'

export const adminInviteRequestsApproveHandler = new Hono().post(
  '/admin.inviteRequests.approve',
  postAdminInviteRequestsApproveHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
