import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101UpdateSubscriptionsToEventBridgeHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge',
  postXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
