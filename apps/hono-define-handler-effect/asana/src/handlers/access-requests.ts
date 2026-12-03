import { Hono } from 'hono'
import {
  getAccessRequestsHandler,
  postAccessRequestsHandler,
  postAccessRequestsAccessRequestGidApproveHandler,
  postAccessRequestsAccessRequestGidRejectHandler,
} from '../routes'

export const accessRequestsHandler = new Hono()
  .get(
    '/access_requests',
    getAccessRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/access_requests',
    postAccessRequestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/access_requests/:access_request_gid/approve',
    postAccessRequestsAccessRequestGidApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/access_requests/:access_request_gid/reject',
    postAccessRequestsAccessRequestGidRejectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
