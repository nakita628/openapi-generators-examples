import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101ModifyEventSubscriptionHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101ModifyEventSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription',
  postXAmzTargetAmazonDMSv20160101ModifyEventSubscriptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
