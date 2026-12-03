import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810ImportTableHandler } from '../routes'

export const xAmzTargetDynamoDb20120810ImportTableHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ImportTable',
  postXAmzTargetDynamoDB20120810ImportTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
