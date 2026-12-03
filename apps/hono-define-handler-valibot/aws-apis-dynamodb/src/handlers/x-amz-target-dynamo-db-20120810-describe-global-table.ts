import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DescribeGlobalTableHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DescribeGlobalTableHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable',
  postXAmzTargetDynamoDB20120810DescribeGlobalTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
