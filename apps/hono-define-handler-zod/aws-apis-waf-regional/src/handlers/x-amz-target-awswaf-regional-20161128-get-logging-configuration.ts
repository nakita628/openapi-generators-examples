import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetLoggingConfigurationHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetLoggingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetLoggingConfiguration',
  postXAmzTargetAWSWAFRegional20161128GetLoggingConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
