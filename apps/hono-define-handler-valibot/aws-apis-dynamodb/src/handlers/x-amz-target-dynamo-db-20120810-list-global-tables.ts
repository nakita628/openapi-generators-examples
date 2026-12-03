import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810ListGlobalTablesHandler } from '../routes'

export const xAmzTargetDynamoDb20120810ListGlobalTablesHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ListGlobalTables',
  postXAmzTargetDynamoDB20120810ListGlobalTablesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
