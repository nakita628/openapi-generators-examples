import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810ListBackupsHandler } from '../routes'

export const xAmzTargetDynamoDb20120810ListBackupsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ListBackups',
  postXAmzTargetDynamoDB20120810ListBackupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
