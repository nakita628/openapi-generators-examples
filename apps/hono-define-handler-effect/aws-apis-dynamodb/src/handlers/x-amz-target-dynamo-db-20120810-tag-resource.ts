import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810TagResourceHandler } from '../routes'

export const xAmzTargetDynamoDb20120810TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.TagResource',
  postXAmzTargetDynamoDB20120810TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
