import { Elysia } from 'elysia'
import {
  DeleteAnomalySubscriptionRequestSchema,
  DeleteAnomalySubscriptionResponseSchema,
  GenericStringSchema,
  LimitExceededExceptionSchema,
  UnknownSubscriptionExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceDeleteanomalysubscriptionModel } from './model'

export const xAmzTargetAwsinsightsindexserviceDeleteanomalysubscription = new Elysia()
  .model({
    DeleteAnomalySubscriptionRequest: DeleteAnomalySubscriptionRequestSchema,
    DeleteAnomalySubscriptionResponse: DeleteAnomalySubscriptionResponseSchema,
    GenericString: GenericStringSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    UnknownSubscriptionException: UnknownSubscriptionExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsinsightsindexserviceDeleteanomalysubscriptionModel.DeleteAnomalySubscriptionHeaders,
      body: 'DeleteAnomalySubscriptionRequest',
      response: {
        200: 'DeleteAnomalySubscriptionResponse',
        480: 'LimitExceededException',
        481: 'UnknownSubscriptionException',
      },
      detail: {
        tags: [],
        description: 'Deletes a cost anomaly subscription. ',
        operationId: 'DeleteAnomalySubscription',
      },
    },
  )
