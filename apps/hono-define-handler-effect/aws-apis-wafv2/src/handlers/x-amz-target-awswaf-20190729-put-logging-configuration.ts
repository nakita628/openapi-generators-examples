import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729PutLoggingConfigurationHandler } from '../routes'

export const xAmzTargetAwswaf20190729PutLoggingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration',
  postXAmzTargetAWSWAF20190729PutLoggingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
