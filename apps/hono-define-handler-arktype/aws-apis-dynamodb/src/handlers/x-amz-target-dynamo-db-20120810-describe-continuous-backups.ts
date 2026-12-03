import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DescribeContinuousBackupsHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DescribeContinuousBackupsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups',
  postXAmzTargetDynamoDB20120810DescribeContinuousBackupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
