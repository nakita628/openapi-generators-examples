import { Elysia } from 'elysia'
import {
  AnyLengthStringSchema,
  ComprehendFlywheelArnSchema,
  ComprehendModelArnSchema,
  FlywheelFilterSchema,
  FlywheelIterationIdSchema,
  FlywheelStatusSchema,
  FlywheelSummarySchema,
  FlywheelSummaryListSchema,
  InternalServerExceptionSchema,
  InvalidFilterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListFlywheelsRequestSchema,
  ListFlywheelsResponseSchema,
  MaxResultsIntegerSchema,
  ModelTypeSchema,
  S3UriSchema,
  StringSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127ListflywheelsModel } from './model'

export const xAmzTargetComprehend20171127Listflywheels = new Elysia()
  .model({
    AnyLengthString: AnyLengthStringSchema,
    ComprehendFlywheelArn: ComprehendFlywheelArnSchema,
    ComprehendModelArn: ComprehendModelArnSchema,
    FlywheelFilter: FlywheelFilterSchema,
    FlywheelIterationId: FlywheelIterationIdSchema,
    FlywheelStatus: FlywheelStatusSchema,
    FlywheelSummary: FlywheelSummarySchema,
    FlywheelSummaryList: FlywheelSummaryListSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidFilterException: InvalidFilterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListFlywheelsRequest: ListFlywheelsRequestSchema,
    ListFlywheelsResponse: ListFlywheelsResponseSchema,
    MaxResultsInteger: MaxResultsIntegerSchema,
    ModelType: ModelTypeSchema,
    S3Uri: S3UriSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.ListFlywheels', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetComprehend20171127ListflywheelsModel.ListFlywheelsQuery,
    headers: XAmzTargetComprehend20171127ListflywheelsModel.ListFlywheelsHeaders,
    body: 'ListFlywheelsRequest',
    response: {
      200: 'ListFlywheelsResponse',
      480: 'InvalidRequestException',
      481: 'TooManyRequestsException',
      482: 'InvalidFilterException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Gets a list of the flywheels that you have created.',
      operationId: 'ListFlywheels',
    },
  })
