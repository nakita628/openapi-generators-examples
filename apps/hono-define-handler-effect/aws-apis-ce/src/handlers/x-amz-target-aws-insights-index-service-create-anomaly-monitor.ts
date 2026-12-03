import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceCreateAnomalyMonitorHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor',
  postXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
