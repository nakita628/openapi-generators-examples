import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeEventTrackerHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeEventTrackerHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeEventTracker',
  postXAmzTargetAmazonPersonalizeDescribeEventTrackerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
