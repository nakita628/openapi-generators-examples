import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceGetJobUnlockCodeHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode',
  postXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
