import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810ListImportsHandler } from '../routes'

export const xAmzTargetDynamoDb20120810ListImportsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ListImports',
  postXAmzTargetDynamoDB20120810ListImportsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
