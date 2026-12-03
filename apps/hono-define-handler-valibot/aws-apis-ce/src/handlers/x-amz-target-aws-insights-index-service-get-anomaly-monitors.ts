import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetAnomalyMonitorsHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors',
  postXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
