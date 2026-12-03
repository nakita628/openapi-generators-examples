import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DescribeBackupHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DescribeBackupHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeBackup',
  postXAmzTargetDynamoDB20120810DescribeBackupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
