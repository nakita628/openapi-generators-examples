import { Hono } from 'hono'
import { postAccessRequestsCreateHandler } from '../routes'

export const accessRequestsCreateHandler = new Hono().post(
  '/accessRequests.create',
  postAccessRequestsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
