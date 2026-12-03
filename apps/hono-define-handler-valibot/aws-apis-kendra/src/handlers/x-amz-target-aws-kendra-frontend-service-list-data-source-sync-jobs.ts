import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceListDataSourceSyncJobsHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceListDataSourceSyncJobsHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs',
  postXAmzTargetAWSKendraFrontendServiceListDataSourceSyncJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
