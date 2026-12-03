import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetCostAndUsageWithResourcesHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources',
  postXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
