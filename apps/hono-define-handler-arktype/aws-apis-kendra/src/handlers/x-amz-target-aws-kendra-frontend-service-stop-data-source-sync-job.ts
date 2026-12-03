import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJobHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceStopDataSourceSyncJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob',
  postXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
