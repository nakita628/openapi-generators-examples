import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810GetItemHandler } from '../routes'

export const xAmzTargetDynamoDb20120810GetItemHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.GetItem',
  postXAmzTargetDynamoDB20120810GetItemHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
