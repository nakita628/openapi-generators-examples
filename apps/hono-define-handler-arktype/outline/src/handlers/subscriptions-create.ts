import { Hono } from 'hono'
import { postSubscriptionsCreateHandler } from '../routes'

export const subscriptionsCreateHandler = new Hono().post(
  '/subscriptions.create',
  postSubscriptionsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
