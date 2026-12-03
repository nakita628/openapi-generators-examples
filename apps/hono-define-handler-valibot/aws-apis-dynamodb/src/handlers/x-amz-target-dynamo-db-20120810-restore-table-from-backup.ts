import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810RestoreTableFromBackupHandler } from '../routes'

export const xAmzTargetDynamoDb20120810RestoreTableFromBackupHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup',
  postXAmzTargetDynamoDB20120810RestoreTableFromBackupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
