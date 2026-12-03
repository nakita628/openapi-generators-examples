import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810ExecuteStatementHandler } from '../routes'

export const xAmzTargetDynamoDb20120810ExecuteStatementHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ExecuteStatement',
  postXAmzTargetDynamoDB20120810ExecuteStatementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
