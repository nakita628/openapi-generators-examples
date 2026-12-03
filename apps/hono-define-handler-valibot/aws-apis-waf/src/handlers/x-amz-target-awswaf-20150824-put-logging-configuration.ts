import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824PutLoggingConfigurationHandler } from '../routes'

export const xAmzTargetAwswaf20150824PutLoggingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration',
  postXAmzTargetAWSWAF20150824PutLoggingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
