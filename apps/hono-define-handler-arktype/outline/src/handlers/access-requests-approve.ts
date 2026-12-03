import { Hono } from 'hono'
import { postAccessRequestsApproveHandler } from '../routes'

export const accessRequestsApproveHandler = new Hono().post(
  '/accessRequests.approve',
  postAccessRequestsApproveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
