import { Hono } from 'hono'
import { postSupportRequestsHandler } from '../routes'

export const supportRequestsHandler = new Hono().post(
  '/support-requests',
  postSupportRequestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
