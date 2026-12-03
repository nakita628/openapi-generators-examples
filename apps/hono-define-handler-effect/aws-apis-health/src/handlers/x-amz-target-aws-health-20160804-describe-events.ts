import { Hono } from 'hono'
import { postXAmzTargetAWSHealth20160804DescribeEventsHandler } from '../routes'

export const xAmzTargetAwsHealth20160804DescribeEventsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHealth_20160804.DescribeEvents',
  postXAmzTargetAWSHealth20160804DescribeEventsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
