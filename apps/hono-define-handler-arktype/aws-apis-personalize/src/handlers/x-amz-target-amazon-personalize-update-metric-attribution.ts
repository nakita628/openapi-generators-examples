import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeUpdateMetricAttributionHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeUpdateMetricAttributionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution',
  postXAmzTargetAmazonPersonalizeUpdateMetricAttributionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
