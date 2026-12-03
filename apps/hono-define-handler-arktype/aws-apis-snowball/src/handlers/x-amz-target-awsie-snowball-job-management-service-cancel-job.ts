import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceCancelJobHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceCancelJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob',
  postXAmzTargetAWSIESnowballJobManagementServiceCancelJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
