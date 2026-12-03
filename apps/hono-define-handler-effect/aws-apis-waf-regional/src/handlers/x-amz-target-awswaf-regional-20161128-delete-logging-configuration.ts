import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DeleteLoggingConfigurationHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DeleteLoggingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteLoggingConfiguration',
  postXAmzTargetAWSWAFRegional20161128DeleteLoggingConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
