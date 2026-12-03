import { Hono } from 'hono'
import { postXAmzTargetSageMakerStopInferenceRecommendationsJobHandler } from '../routes'

export const xAmzTargetSageMakerStopInferenceRecommendationsJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob',
  postXAmzTargetSageMakerStopInferenceRecommendationsJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
