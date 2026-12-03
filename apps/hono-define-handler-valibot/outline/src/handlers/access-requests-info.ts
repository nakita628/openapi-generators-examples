import { Hono } from 'hono'
import { postAccessRequestsInfoHandler } from '../routes'

export const accessRequestsInfoHandler = new Hono().post(
  '/accessRequests.info',
  postAccessRequestsInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
