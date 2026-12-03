import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DescribeLimitsHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DescribeLimitsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeLimits',
  postXAmzTargetDynamoDB20120810DescribeLimitsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
