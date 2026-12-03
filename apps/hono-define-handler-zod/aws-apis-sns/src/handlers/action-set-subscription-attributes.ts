import { Hono } from 'hono'
import {
  getActionSetSubscriptionAttributesHandler,
  postActionSetSubscriptionAttributesHandler,
} from '../routes'

export const actionSetSubscriptionAttributesHandler = new Hono()
  .get(
    '/#Action=SetSubscriptionAttributes',
    getActionSetSubscriptionAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetSubscriptionAttributes',
    postActionSetSubscriptionAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
