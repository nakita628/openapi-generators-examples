import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceDeleteAnomalyMonitorHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor',
  postXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
