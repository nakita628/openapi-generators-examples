import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DescribeEndpointsHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DescribeEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints',
  postXAmzTargetDynamoDB20120810DescribeEndpointsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
