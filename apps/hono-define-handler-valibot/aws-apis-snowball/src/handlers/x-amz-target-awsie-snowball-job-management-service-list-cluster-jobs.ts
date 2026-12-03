import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceListClusterJobsHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceListClusterJobsHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs',
  postXAmzTargetAWSIESnowballJobManagementServiceListClusterJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
