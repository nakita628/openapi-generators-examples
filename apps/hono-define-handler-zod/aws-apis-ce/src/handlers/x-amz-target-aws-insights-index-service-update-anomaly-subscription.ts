import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceUpdateAnomalySubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription',
  postXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
