import { Hono } from 'hono'
import { postSubscriptionsInfoHandler } from '../routes'

export const subscriptionsInfoHandler = new Hono().post(
  '/subscriptions.info',
  postSubscriptionsInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
