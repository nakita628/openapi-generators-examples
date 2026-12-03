import { Hono } from 'hono'
import { postXAmzTargetAWSHealth20160804DescribeEventDetailsHandler } from '../routes'

export const xAmzTargetAwsHealth20160804DescribeEventDetailsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails',
  postXAmzTargetAWSHealth20160804DescribeEventDetailsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
