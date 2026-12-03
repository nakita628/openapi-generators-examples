import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DescribeGlobalTableSettingsHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DescribeGlobalTableSettingsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings',
  postXAmzTargetDynamoDB20120810DescribeGlobalTableSettingsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
