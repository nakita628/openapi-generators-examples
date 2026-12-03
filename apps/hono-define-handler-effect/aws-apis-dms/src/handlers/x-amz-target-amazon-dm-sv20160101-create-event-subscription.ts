import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101CreateEventSubscriptionHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101CreateEventSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription',
  postXAmzTargetAmazonDMSv20160101CreateEventSubscriptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
