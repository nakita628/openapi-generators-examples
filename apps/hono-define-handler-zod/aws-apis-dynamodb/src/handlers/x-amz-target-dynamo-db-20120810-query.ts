import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810QueryHandler } from '../routes'

export const xAmzTargetDynamoDb20120810QueryHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.Query',
  postXAmzTargetDynamoDB20120810QueryHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
