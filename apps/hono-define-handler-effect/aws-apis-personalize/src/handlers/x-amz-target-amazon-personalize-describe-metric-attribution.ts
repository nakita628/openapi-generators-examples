import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeMetricAttributionHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeMetricAttributionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution',
  postXAmzTargetAmazonPersonalizeDescribeMetricAttributionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
