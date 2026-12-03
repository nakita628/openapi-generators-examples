import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810ScanHandler } from '../routes'

export const xAmzTargetDynamoDb20120810ScanHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.Scan',
  postXAmzTargetDynamoDB20120810ScanHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
