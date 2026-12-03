import { Hono } from 'hono'
import {
  getActionConfirmSubscriptionHandler,
  postActionConfirmSubscriptionHandler,
} from '../routes'

export const actionConfirmSubscriptionHandler = new Hono()
  .get(
    '/#Action=ConfirmSubscription',
    getActionConfirmSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ConfirmSubscription',
    postActionConfirmSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
