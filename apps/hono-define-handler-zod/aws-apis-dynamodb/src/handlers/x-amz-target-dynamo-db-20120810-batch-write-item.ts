import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810BatchWriteItemHandler } from '../routes'

export const xAmzTargetDynamoDb20120810BatchWriteItemHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.BatchWriteItem',
  postXAmzTargetDynamoDB20120810BatchWriteItemHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
