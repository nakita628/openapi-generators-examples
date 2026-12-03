import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceCreateJobHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceCreateJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob',
  postXAmzTargetAWSIESnowballJobManagementServiceCreateJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
