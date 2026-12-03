import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810BatchGetItemHandler } from '../routes'

export const xAmzTargetDynamoDb20120810BatchGetItemHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.BatchGetItem',
  postXAmzTargetDynamoDB20120810BatchGetItemHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
