import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810UpdateContinuousBackupsHandler } from '../routes'

export const xAmzTargetDynamoDb20120810UpdateContinuousBackupsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups',
  postXAmzTargetDynamoDB20120810UpdateContinuousBackupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
