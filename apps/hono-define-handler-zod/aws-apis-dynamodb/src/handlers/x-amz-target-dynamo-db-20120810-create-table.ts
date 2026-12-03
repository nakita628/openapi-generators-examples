import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810CreateTableHandler } from '../routes'

export const xAmzTargetDynamoDb20120810CreateTableHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.CreateTable',
  postXAmzTargetDynamoDB20120810CreateTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
