import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810CreateBackupHandler } from '../routes'

export const xAmzTargetDynamoDb20120810CreateBackupHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.CreateBackup',
  postXAmzTargetDynamoDB20120810CreateBackupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
