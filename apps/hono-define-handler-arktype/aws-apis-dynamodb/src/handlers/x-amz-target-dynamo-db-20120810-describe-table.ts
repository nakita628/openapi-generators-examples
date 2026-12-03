import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DescribeTableHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DescribeTableHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeTable',
  postXAmzTargetDynamoDB20120810DescribeTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
