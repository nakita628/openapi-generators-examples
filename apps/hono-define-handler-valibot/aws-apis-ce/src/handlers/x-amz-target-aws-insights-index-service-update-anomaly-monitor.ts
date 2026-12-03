import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceUpdateAnomalyMonitorHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor',
  postXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
