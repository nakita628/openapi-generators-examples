import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810RestoreTableToPointInTimeHandler } from '../routes'

export const xAmzTargetDynamoDb20120810RestoreTableToPointInTimeHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime',
  postXAmzTargetDynamoDB20120810RestoreTableToPointInTimeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
