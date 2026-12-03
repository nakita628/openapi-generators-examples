import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729DeleteLoggingConfigurationHandler } from '../routes'

export const xAmzTargetAwswaf20190729DeleteLoggingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration',
  postXAmzTargetAWSWAF20190729DeleteLoggingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
