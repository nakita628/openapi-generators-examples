import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810ListExportsHandler } from '../routes'

export const xAmzTargetDynamoDb20120810ListExportsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ListExports',
  postXAmzTargetDynamoDB20120810ListExportsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
