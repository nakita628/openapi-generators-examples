import { Hono } from 'hono'
import { postAccessRequestsDismissHandler } from '../routes'

export const accessRequestsDismissHandler = new Hono().post(
  '/accessRequests.dismiss',
  postAccessRequestsDismissHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
