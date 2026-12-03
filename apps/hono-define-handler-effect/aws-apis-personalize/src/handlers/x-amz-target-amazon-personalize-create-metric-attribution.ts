import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeCreateMetricAttributionHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeCreateMetricAttributionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution',
  postXAmzTargetAmazonPersonalizeCreateMetricAttributionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
