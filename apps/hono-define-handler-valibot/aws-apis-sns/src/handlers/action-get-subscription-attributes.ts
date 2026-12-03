import { Hono } from 'hono'
import {
  getActionGetSubscriptionAttributesHandler,
  postActionGetSubscriptionAttributesHandler,
} from '../routes'

export const actionGetSubscriptionAttributesHandler = new Hono()
  .get(
    '/#Action=GetSubscriptionAttributes',
    getActionGetSubscriptionAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetSubscriptionAttributes',
    postActionGetSubscriptionAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
