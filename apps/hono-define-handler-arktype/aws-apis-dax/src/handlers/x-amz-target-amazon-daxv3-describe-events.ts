import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3DescribeEventsHandler } from '../routes'

export const xAmzTargetAmazonDaxv3DescribeEventsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DescribeEvents',
  postXAmzTargetAmazonDAXV3DescribeEventsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
