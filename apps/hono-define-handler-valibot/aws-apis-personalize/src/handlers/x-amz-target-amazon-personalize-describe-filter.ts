import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeFilterHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeFilterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeFilter',
  postXAmzTargetAmazonPersonalizeDescribeFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
