import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetAnomalySubscriptionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions',
  postXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
