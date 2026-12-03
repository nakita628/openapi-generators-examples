import { Hono } from 'hono'
import {
  getActionAddSourceIdentifierToSubscriptionHandler,
  postActionAddSourceIdentifierToSubscriptionHandler,
} from '../routes'

export const actionAddSourceIdentifierToSubscriptionHandler = new Hono()
  .get(
    '/#Action=AddSourceIdentifierToSubscription',
    getActionAddSourceIdentifierToSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AddSourceIdentifierToSubscription',
    postActionAddSourceIdentifierToSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
