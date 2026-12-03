import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJobHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceStartDataSourceSyncJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob',
  postXAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
