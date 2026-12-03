import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810UntagResourceHandler } from '../routes'

export const xAmzTargetDynamoDb20120810UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.UntagResource',
  postXAmzTargetDynamoDB20120810UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
