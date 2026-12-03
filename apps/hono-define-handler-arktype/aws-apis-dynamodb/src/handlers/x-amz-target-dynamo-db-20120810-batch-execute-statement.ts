import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810BatchExecuteStatementHandler } from '../routes'

export const xAmzTargetDynamoDb20120810BatchExecuteStatementHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement',
  postXAmzTargetDynamoDB20120810BatchExecuteStatementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
