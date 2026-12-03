import { Hono } from 'hono'
import {
  getActionDeleteEventSubscriptionHandler,
  postActionDeleteEventSubscriptionHandler,
} from '../routes'

export const actionDeleteEventSubscriptionHandler = new Hono()
  .get(
    '/#Action=DeleteEventSubscription',
    getActionDeleteEventSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteEventSubscription',
    postActionDeleteEventSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
