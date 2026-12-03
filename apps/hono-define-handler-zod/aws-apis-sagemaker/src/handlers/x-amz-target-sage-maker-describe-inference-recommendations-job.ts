import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeInferenceRecommendationsJobHandler } from '../routes'

export const xAmzTargetSageMakerDescribeInferenceRecommendationsJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob',
  postXAmzTargetSageMakerDescribeInferenceRecommendationsJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
