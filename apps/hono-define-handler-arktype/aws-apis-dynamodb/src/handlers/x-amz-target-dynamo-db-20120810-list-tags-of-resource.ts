import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810ListTagsOfResourceHandler } from '../routes'

export const xAmzTargetDynamoDb20120810ListTagsOfResourceHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource',
  postXAmzTargetDynamoDB20120810ListTagsOfResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
