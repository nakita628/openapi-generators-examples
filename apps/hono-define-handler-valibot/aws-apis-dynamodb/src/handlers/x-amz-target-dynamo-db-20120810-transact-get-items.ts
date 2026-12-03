import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810TransactGetItemsHandler } from '../routes'

export const xAmzTargetDynamoDb20120810TransactGetItemsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.TransactGetItems',
  postXAmzTargetDynamoDB20120810TransactGetItemsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
