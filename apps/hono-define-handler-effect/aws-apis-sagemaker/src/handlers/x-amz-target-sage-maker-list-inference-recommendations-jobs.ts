import { Hono } from 'hono'
import { postXAmzTargetSageMakerListInferenceRecommendationsJobsHandler } from '../routes'

export const xAmzTargetSageMakerListInferenceRecommendationsJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs',
  postXAmzTargetSageMakerListInferenceRecommendationsJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
