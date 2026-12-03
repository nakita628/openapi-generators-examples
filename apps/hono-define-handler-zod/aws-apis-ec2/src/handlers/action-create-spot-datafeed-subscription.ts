import { Hono } from 'hono'
import {
  getActionCreateSpotDatafeedSubscriptionHandler,
  postActionCreateSpotDatafeedSubscriptionHandler,
} from '../routes'

export const actionCreateSpotDatafeedSubscriptionHandler = new Hono()
  .get(
    '/#Action=CreateSpotDatafeedSubscription',
    getActionCreateSpotDatafeedSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateSpotDatafeedSubscription',
    postActionCreateSpotDatafeedSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
