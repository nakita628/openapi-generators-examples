import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateInferenceRecommendationsJobHandler } from '../routes'

export const xAmzTargetSageMakerCreateInferenceRecommendationsJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob',
  postXAmzTargetSageMakerCreateInferenceRecommendationsJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
