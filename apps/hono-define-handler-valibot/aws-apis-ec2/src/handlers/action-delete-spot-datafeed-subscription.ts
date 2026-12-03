import { Hono } from 'hono'
import {
  getActionDeleteSpotDatafeedSubscriptionHandler,
  postActionDeleteSpotDatafeedSubscriptionHandler,
} from '../routes'

export const actionDeleteSpotDatafeedSubscriptionHandler = new Hono()
  .get(
    '/#Action=DeleteSpotDatafeedSubscription',
    getActionDeleteSpotDatafeedSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteSpotDatafeedSubscription',
    postActionDeleteSpotDatafeedSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
