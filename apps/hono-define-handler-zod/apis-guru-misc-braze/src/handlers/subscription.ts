import { Hono } from 'hono'
import { getSubscriptionStatusGetHandler, getSubscriptionUserStatusHandler } from '../routes'

export const subscriptionHandler = new Hono()
  .get(
    '/subscription/status/get',
    getSubscriptionStatusGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscription/user/status',
    getSubscriptionUserStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
