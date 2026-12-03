import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810UpdateItemHandler } from '../routes'

export const xAmzTargetDynamoDb20120810UpdateItemHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.UpdateItem',
  postXAmzTargetDynamoDB20120810UpdateItemHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
