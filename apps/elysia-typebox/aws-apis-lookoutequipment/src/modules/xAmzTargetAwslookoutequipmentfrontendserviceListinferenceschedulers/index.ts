import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DataDelayOffsetInMinutesSchema,
  DataUploadFrequencySchema,
  InferenceSchedulerArnSchema,
  InferenceSchedulerIdentifierSchema,
  InferenceSchedulerNameSchema,
  InferenceSchedulerStatusSchema,
  InferenceSchedulerSummariesSchema,
  InferenceSchedulerSummarySchema,
  InternalServerExceptionSchema,
  LatestInferenceResultSchema,
  ListInferenceSchedulersRequestSchema,
  ListInferenceSchedulersResponseSchema,
  MaxResultsSchema,
  ModelArnSchema,
  ModelNameSchema,
  NextTokenSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceListinferenceschedulersModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceListinferenceschedulers = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DataDelayOffsetInMinutes: DataDelayOffsetInMinutesSchema,
    DataUploadFrequency: DataUploadFrequencySchema,
    InferenceSchedulerArn: InferenceSchedulerArnSchema,
    InferenceSchedulerIdentifier: InferenceSchedulerIdentifierSchema,
    InferenceSchedulerName: InferenceSchedulerNameSchema,
    InferenceSchedulerStatus: InferenceSchedulerStatusSchema,
    InferenceSchedulerSummaries: InferenceSchedulerSummariesSchema,
    InferenceSchedulerSummary: InferenceSchedulerSummarySchema,
    InternalServerException: InternalServerExceptionSchema,
    LatestInferenceResult: LatestInferenceResultSchema,
    ListInferenceSchedulersRequest: ListInferenceSchedulersRequestSchema,
    ListInferenceSchedulersResponse: ListInferenceSchedulersResponseSchema,
    MaxResults: MaxResultsSchema,
    ModelArn: ModelArnSchema,
    ModelName: ModelNameSchema,
    NextToken: NextTokenSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwslookoutequipmentfrontendserviceListinferenceschedulersModel.ListInferenceSchedulersQuery,
      headers:
        XAmzTargetAwslookoutequipmentfrontendserviceListinferenceschedulersModel.ListInferenceSchedulersHeaders,
      body: 'ListInferenceSchedulersRequest',
      response: {
        200: 'ListInferenceSchedulersResponse',
        480: 'ValidationException',
        481: 'ThrottlingException',
        482: 'AccessDeniedException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Retrieves a list of all inference schedulers currently available for your account. ',
        operationId: 'ListInferenceSchedulers',
      },
    },
  )
