import { Hono } from 'hono'
import {
  getActionCreateEventSubscriptionHandler,
  postActionCreateEventSubscriptionHandler,
} from '../routes'

export const actionCreateEventSubscriptionHandler = new Hono()
  .get(
    '/#Action=CreateEventSubscription',
    getActionCreateEventSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateEventSubscription',
    postActionCreateEventSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
