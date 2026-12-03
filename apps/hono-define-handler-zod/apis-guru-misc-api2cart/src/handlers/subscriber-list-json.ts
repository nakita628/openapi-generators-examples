import { Hono } from 'hono'
import { getSubscriberListJsonHandler } from '../routes'

export const subscriberListJsonHandler = new Hono().get(
  '/subscriber.list.json',
  getSubscriberListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
