import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729GetLoggingConfigurationHandler } from '../routes'

export const xAmzTargetAwswaf20190729GetLoggingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration',
  postXAmzTargetAWSWAF20190729GetLoggingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
