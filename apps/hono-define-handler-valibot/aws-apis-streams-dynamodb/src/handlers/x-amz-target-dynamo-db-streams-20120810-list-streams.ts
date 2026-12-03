import { Hono } from 'hono'
import { postXAmzTargetDynamoDBStreams20120810ListStreamsHandler } from '../routes'

export const xAmzTargetDynamoDbStreams20120810ListStreamsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDBStreams_20120810.ListStreams',
  postXAmzTargetDynamoDBStreams20120810ListStreamsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
