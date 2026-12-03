import { Hono } from 'hono'
import { postXAmzTargetAWSHealth20160804DescribeEventTypesHandler } from '../routes'

export const xAmzTargetAwsHealth20160804DescribeEventTypesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes',
  postXAmzTargetAWSHealth20160804DescribeEventTypesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
