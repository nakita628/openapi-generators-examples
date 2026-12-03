import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810UpdateTimeToLiveHandler } from '../routes'

export const xAmzTargetDynamoDb20120810UpdateTimeToLiveHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive',
  postXAmzTargetDynamoDB20120810UpdateTimeToLiveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
