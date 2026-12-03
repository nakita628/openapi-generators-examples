import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceCreateAnomalySubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription',
  postXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
