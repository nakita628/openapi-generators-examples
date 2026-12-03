import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810UpdateGlobalTableHandler } from '../routes'

export const xAmzTargetDynamoDb20120810UpdateGlobalTableHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable',
  postXAmzTargetDynamoDB20120810UpdateGlobalTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
