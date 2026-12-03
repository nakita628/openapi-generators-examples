import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810ExportTableToPointInTimeHandler } from '../routes'

export const xAmzTargetDynamoDb20120810ExportTableToPointInTimeHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime',
  postXAmzTargetDynamoDB20120810ExportTableToPointInTimeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
