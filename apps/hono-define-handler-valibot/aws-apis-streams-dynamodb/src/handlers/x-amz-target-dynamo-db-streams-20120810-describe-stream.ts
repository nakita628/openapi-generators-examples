import { Hono } from 'hono'
import { postXAmzTargetDynamoDBStreams20120810DescribeStreamHandler } from '../routes'

export const xAmzTargetDynamoDbStreams20120810DescribeStreamHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream',
  postXAmzTargetDynamoDBStreams20120810DescribeStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
