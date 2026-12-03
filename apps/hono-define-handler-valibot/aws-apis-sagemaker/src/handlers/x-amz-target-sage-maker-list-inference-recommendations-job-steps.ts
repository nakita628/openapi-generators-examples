import { Hono } from 'hono'
import { postXAmzTargetSageMakerListInferenceRecommendationsJobStepsHandler } from '../routes'

export const xAmzTargetSageMakerListInferenceRecommendationsJobStepsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps',
  postXAmzTargetSageMakerListInferenceRecommendationsJobStepsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
