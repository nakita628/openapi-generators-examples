import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceGetSnapshotsHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceGetSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.GetSnapshots',
  postXAmzTargetAWSKendraFrontendServiceGetSnapshotsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
