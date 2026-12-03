import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810ExecuteTransactionHandler } from '../routes'

export const xAmzTargetDynamoDb20120810ExecuteTransactionHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction',
  postXAmzTargetDynamoDB20120810ExecuteTransactionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
