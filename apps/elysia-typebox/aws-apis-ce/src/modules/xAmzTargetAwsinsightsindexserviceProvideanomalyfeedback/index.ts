import { Elysia } from 'elysia'
import {
  AnomalyFeedbackTypeSchema,
  GenericStringSchema,
  LimitExceededExceptionSchema,
  ProvideAnomalyFeedbackRequestSchema,
  ProvideAnomalyFeedbackResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceProvideanomalyfeedbackModel } from './model'

export const xAmzTargetAwsinsightsindexserviceProvideanomalyfeedback = new Elysia()
  .model({
    AnomalyFeedbackType: AnomalyFeedbackTypeSchema,
    GenericString: GenericStringSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ProvideAnomalyFeedbackRequest: ProvideAnomalyFeedbackRequestSchema,
    ProvideAnomalyFeedbackResponse: ProvideAnomalyFeedbackResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsinsightsindexserviceProvideanomalyfeedbackModel.ProvideAnomalyFeedbackHeaders,
      body: 'ProvideAnomalyFeedbackRequest',
      response: { 200: 'ProvideAnomalyFeedbackResponse', 480: 'LimitExceededException' },
      detail: {
        tags: [],
        description: 'Modifies the feedback property of a given cost anomaly. ',
        operationId: 'ProvideAnomalyFeedback',
      },
    },
  )
