import { Hono } from 'hono'
import { getSubscriptionHandler } from '../routes'

export const subscriptionHandler = new Hono().get(
  '/subscription',
  getSubscriptionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
