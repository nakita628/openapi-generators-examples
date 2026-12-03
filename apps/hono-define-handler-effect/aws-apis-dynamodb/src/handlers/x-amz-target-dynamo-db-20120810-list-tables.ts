import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810ListTablesHandler } from '../routes'

export const xAmzTargetDynamoDb20120810ListTablesHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ListTables',
  postXAmzTargetDynamoDB20120810ListTablesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
