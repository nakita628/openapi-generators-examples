import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DeleteItemHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DeleteItemHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DeleteItem',
  postXAmzTargetDynamoDB20120810DeleteItemHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
