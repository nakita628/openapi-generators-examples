import { Hono } from 'hono'
import { postXAmzTargetAWSHealth20160804DescribeEntityAggregatesHandler } from '../routes'

export const xAmzTargetAwsHealth20160804DescribeEntityAggregatesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates',
  postXAmzTargetAWSHealth20160804DescribeEntityAggregatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
