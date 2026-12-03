import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128PutLoggingConfigurationHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128PutLoggingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.PutLoggingConfiguration',
  postXAmzTargetAWSWAFRegional20161128PutLoggingConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
