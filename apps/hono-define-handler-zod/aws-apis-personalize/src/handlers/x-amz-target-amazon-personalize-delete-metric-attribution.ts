import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDeleteMetricAttributionHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDeleteMetricAttributionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution',
  postXAmzTargetAmazonPersonalizeDeleteMetricAttributionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
