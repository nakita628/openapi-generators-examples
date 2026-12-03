import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary',
  postXAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
