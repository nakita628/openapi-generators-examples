import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810UpdateGlobalTableSettingsHandler } from '../routes'

export const xAmzTargetDynamoDb20120810UpdateGlobalTableSettingsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings',
  postXAmzTargetDynamoDB20120810UpdateGlobalTableSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
