import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824DeleteLoggingConfigurationHandler } from '../routes'

export const xAmzTargetAwswaf20150824DeleteLoggingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration',
  postXAmzTargetAWSWAF20150824DeleteLoggingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
