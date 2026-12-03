import { Hono } from 'hono'
import { postXAmzTargetDynamoDBStreams20120810GetRecordsHandler } from '../routes'

export const xAmzTargetDynamoDbStreams20120810GetRecordsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDBStreams_20120810.GetRecords',
  postXAmzTargetDynamoDBStreams20120810GetRecordsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
