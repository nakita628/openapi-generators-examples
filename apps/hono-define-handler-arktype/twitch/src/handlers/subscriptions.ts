import { Hono } from 'hono'
import { getSubscriptionsHandler, getSubscriptionsUserHandler } from '../routes'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    getSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/user',
    getSubscriptionsUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
