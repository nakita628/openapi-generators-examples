import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DeleteTableHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DeleteTableHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DeleteTable',
  postXAmzTargetDynamoDB20120810DeleteTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
