import { Hono } from 'hono'
import { postSubscriptionsListHandler } from '../routes'

export const subscriptionsListHandler = new Hono().post(
  '/subscriptions.list',
  postSubscriptionsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
