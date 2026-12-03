import { Elysia } from 'elysia'
import {
  AnyLengthStringSchema,
  ComprehendFlywheelArnSchema,
  ComprehendModelArnSchema,
  DoubleSchema,
  FlywheelIterationFilterSchema,
  FlywheelIterationIdSchema,
  FlywheelIterationPropertiesSchema,
  FlywheelIterationPropertiesListSchema,
  FlywheelIterationStatusSchema,
  FlywheelModelEvaluationMetricsSchema,
  InternalServerExceptionSchema,
  InvalidFilterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListFlywheelIterationHistoryRequestSchema,
  ListFlywheelIterationHistoryResponseSchema,
  MaxResultsIntegerSchema,
  ResourceNotFoundExceptionSchema,
  S3UriSchema,
  StringSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127ListflywheeliterationhistoryModel } from './model'

export const xAmzTargetComprehend20171127Listflywheeliterationhistory = new Elysia()
  .model({
    AnyLengthString: AnyLengthStringSchema,
    ComprehendFlywheelArn: ComprehendFlywheelArnSchema,
    ComprehendModelArn: ComprehendModelArnSchema,
    Double: DoubleSchema,
    FlywheelIterationFilter: FlywheelIterationFilterSchema,
    FlywheelIterationId: FlywheelIterationIdSchema,
    FlywheelIterationProperties: FlywheelIterationPropertiesSchema,
    FlywheelIterationPropertiesList: FlywheelIterationPropertiesListSchema,
    FlywheelIterationStatus: FlywheelIterationStatusSchema,
    FlywheelModelEvaluationMetrics: FlywheelModelEvaluationMetricsSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidFilterException: InvalidFilterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListFlywheelIterationHistoryRequest: ListFlywheelIterationHistoryRequestSchema,
    ListFlywheelIterationHistoryResponse: ListFlywheelIterationHistoryResponseSchema,
    MaxResultsInteger: MaxResultsIntegerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Uri: S3UriSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Comprehend_20171127.ListFlywheelIterationHistory',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetComprehend20171127ListflywheeliterationhistoryModel.ListFlywheelIterationHistoryQuery,
      headers:
        XAmzTargetComprehend20171127ListflywheeliterationhistoryModel.ListFlywheelIterationHistoryHeaders,
      body: 'ListFlywheelIterationHistoryRequest',
      response: {
        200: 'ListFlywheelIterationHistoryResponse',
        480: 'InvalidRequestException',
        481: 'TooManyRequestsException',
        482: 'InvalidFilterException',
        483: 'ResourceNotFoundException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Information about the history of a flywheel iteration. For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
        operationId: 'ListFlywheelIterationHistory',
      },
    },
  )
