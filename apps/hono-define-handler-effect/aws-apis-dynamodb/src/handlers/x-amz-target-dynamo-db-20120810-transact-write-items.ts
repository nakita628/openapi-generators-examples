import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810TransactWriteItemsHandler } from '../routes'

export const xAmzTargetDynamoDb20120810TransactWriteItemsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.TransactWriteItems',
  postXAmzTargetDynamoDB20120810TransactWriteItemsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
