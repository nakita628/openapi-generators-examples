import { Hono } from 'hono'
import { postSubscriptionsDeleteHandler } from '../routes'

export const subscriptionsDeleteHandler = new Hono().post(
  '/subscriptions.delete',
  postSubscriptionsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
