import { Hono } from 'hono'
import {
  getActionModifyEventSubscriptionHandler,
  postActionModifyEventSubscriptionHandler,
} from '../routes'

export const actionModifyEventSubscriptionHandler = new Hono()
  .get(
    '/#Action=ModifyEventSubscription',
    getActionModifyEventSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyEventSubscription',
    postActionModifyEventSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
