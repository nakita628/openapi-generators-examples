import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EventDurationInSecondsSchema,
  InferenceEventSummariesSchema,
  InferenceEventSummarySchema,
  InferenceSchedulerArnSchema,
  InferenceSchedulerIdentifierSchema,
  InferenceSchedulerNameSchema,
  InternalServerExceptionSchema,
  ListInferenceEventsRequestSchema,
  ListInferenceEventsResponseSchema,
  MaxResultsSchema,
  ModelMetricsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceListinferenceeventsModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceListinferenceevents = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EventDurationInSeconds: EventDurationInSecondsSchema,
    InferenceEventSummaries: InferenceEventSummariesSchema,
    InferenceEventSummary: InferenceEventSummarySchema,
    InferenceSchedulerArn: InferenceSchedulerArnSchema,
    InferenceSchedulerIdentifier: InferenceSchedulerIdentifierSchema,
    InferenceSchedulerName: InferenceSchedulerNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListInferenceEventsRequest: ListInferenceEventsRequestSchema,
    ListInferenceEventsResponse: ListInferenceEventsResponseSchema,
    MaxResults: MaxResultsSchema,
    ModelMetrics: ModelMetricsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwslookoutequipmentfrontendserviceListinferenceeventsModel.ListInferenceEventsQuery,
      headers:
        XAmzTargetAwslookoutequipmentfrontendserviceListinferenceeventsModel.ListInferenceEventsHeaders,
      body: 'ListInferenceEventsRequest',
      response: {
        200: 'ListInferenceEventsResponse',
        480: 'ValidationException',
        481: 'ThrottlingException',
        482: 'ResourceNotFoundException',
        483: 'AccessDeniedException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          ' Lists all inference events that have been found for the specified inference scheduler. ',
        operationId: 'ListInferenceEvents',
      },
    },
  )
