import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceProvideAnomalyFeedbackHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback',
  postXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
