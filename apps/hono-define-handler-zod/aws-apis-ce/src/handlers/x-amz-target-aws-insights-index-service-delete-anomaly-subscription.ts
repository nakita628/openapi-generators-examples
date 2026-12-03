import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceDeleteAnomalySubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription',
  postXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
