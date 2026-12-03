import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceListJobsHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceListJobsHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs',
  postXAmzTargetAWSIESnowballJobManagementServiceListJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
