import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceUpdateJobHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob',
  postXAmzTargetAWSIESnowballJobManagementServiceUpdateJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
