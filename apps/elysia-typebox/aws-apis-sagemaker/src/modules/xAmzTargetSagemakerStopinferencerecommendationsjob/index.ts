import { Elysia, t } from 'elysia'
import {
  RecommendationJobNameSchema,
  ResourceNotFoundSchema,
  StopInferenceRecommendationsJobRequestSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStopinferencerecommendationsjobModel } from './model'

export const xAmzTargetSagemakerStopinferencerecommendationsjob = new Elysia()
  .model({
    RecommendationJobName: RecommendationJobNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StopInferenceRecommendationsJobRequest: StopInferenceRecommendationsJobRequestSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSagemakerStopinferencerecommendationsjobModel.StopInferenceRecommendationsJobHeaders,
    body: 'StopInferenceRecommendationsJobRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Stops an Inference Recommender job.',
      operationId: 'StopInferenceRecommendationsJob',
    },
  })
