import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceGetSnowballUsageHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage',
  postXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
