import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DescribeTimeToLiveHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DescribeTimeToLiveHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive',
  postXAmzTargetDynamoDB20120810DescribeTimeToLiveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
