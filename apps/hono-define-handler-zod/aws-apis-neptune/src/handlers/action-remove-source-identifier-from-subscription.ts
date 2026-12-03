import { Hono } from 'hono'
import {
  getActionRemoveSourceIdentifierFromSubscriptionHandler,
  postActionRemoveSourceIdentifierFromSubscriptionHandler,
} from '../routes'

export const actionRemoveSourceIdentifierFromSubscriptionHandler = new Hono()
  .get(
    '/#Action=RemoveSourceIdentifierFromSubscription',
    getActionRemoveSourceIdentifierFromSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RemoveSourceIdentifierFromSubscription',
    postActionRemoveSourceIdentifierFromSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
