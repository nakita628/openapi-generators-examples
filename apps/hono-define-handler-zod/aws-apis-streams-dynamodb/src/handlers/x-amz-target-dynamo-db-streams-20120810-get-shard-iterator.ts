import { Hono } from 'hono'
import { postXAmzTargetDynamoDBStreams20120810GetShardIteratorHandler } from '../routes'

export const xAmzTargetDynamoDbStreams20120810GetShardIteratorHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator',
  postXAmzTargetDynamoDBStreams20120810GetShardIteratorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
