import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetLoggingConfigurationHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetLoggingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration',
  postXAmzTargetAWSWAF20150824GetLoggingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
