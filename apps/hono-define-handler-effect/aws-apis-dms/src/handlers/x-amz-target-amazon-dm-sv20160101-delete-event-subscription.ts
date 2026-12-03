import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DeleteEventSubscriptionHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DeleteEventSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription',
  postXAmzTargetAmazonDMSv20160101DeleteEventSubscriptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
