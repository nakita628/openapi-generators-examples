import { Hono } from 'hono'
import { postXAmzTargetAWSHealth20160804DescribeEventAggregatesHandler } from '../routes'

export const xAmzTargetAwsHealth20160804DescribeEventAggregatesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates',
  postXAmzTargetAWSHealth20160804DescribeEventAggregatesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
