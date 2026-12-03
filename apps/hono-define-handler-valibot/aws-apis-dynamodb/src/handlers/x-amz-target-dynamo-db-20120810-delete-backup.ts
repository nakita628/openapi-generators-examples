import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DeleteBackupHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DeleteBackupHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DeleteBackup',
  postXAmzTargetDynamoDB20120810DeleteBackupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
