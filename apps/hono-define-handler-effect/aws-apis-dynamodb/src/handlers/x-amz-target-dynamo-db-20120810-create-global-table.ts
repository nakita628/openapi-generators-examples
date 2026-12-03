import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810CreateGlobalTableHandler } from '../routes'

export const xAmzTargetDynamoDb20120810CreateGlobalTableHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable',
  postXAmzTargetDynamoDB20120810CreateGlobalTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
