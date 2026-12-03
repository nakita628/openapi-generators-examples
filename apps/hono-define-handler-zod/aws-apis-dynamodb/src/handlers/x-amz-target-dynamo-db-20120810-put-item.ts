import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810PutItemHandler } from '../routes'

export const xAmzTargetDynamoDb20120810PutItemHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.PutItem',
  postXAmzTargetDynamoDB20120810PutItemHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
