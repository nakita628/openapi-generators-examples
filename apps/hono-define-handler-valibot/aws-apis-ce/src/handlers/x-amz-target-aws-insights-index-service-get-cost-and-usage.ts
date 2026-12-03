import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetCostAndUsageHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetCostAndUsageHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage',
  postXAmzTargetAWSInsightsIndexServiceGetCostAndUsageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
