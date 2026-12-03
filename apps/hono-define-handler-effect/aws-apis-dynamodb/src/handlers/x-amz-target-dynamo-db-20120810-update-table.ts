import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810UpdateTableHandler } from '../routes'

export const xAmzTargetDynamoDb20120810UpdateTableHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.UpdateTable',
  postXAmzTargetDynamoDB20120810UpdateTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
