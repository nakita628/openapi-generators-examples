import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetServiceInstanceSyncStatusHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetServiceInstanceSyncStatusHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus',
  postXAmzTargetAwsProton20200720GetServiceInstanceSyncStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
