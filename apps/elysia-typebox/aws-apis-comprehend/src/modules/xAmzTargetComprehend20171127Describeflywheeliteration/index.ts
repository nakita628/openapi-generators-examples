import { Elysia } from 'elysia'
import {
  AnyLengthStringSchema,
  ComprehendFlywheelArnSchema,
  ComprehendModelArnSchema,
  DescribeFlywheelIterationRequestSchema,
  DescribeFlywheelIterationResponseSchema,
  DoubleSchema,
  FlywheelIterationIdSchema,
  FlywheelIterationPropertiesSchema,
  FlywheelIterationStatusSchema,
  FlywheelModelEvaluationMetricsSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  S3UriSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DescribeflywheeliterationModel } from './model'

export const xAmzTargetComprehend20171127Describeflywheeliteration = new Elysia()
  .model({
    AnyLengthString: AnyLengthStringSchema,
    ComprehendFlywheelArn: ComprehendFlywheelArnSchema,
    ComprehendModelArn: ComprehendModelArnSchema,
    DescribeFlywheelIterationRequest: DescribeFlywheelIterationRequestSchema,
    DescribeFlywheelIterationResponse: DescribeFlywheelIterationResponseSchema,
    Double: DoubleSchema,
    FlywheelIterationId: FlywheelIterationIdSchema,
    FlywheelIterationProperties: FlywheelIterationPropertiesSchema,
    FlywheelIterationStatus: FlywheelIterationStatusSchema,
    FlywheelModelEvaluationMetrics: FlywheelModelEvaluationMetricsSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Uri: S3UriSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DescribeFlywheelIteration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetComprehend20171127DescribeflywheeliterationModel.DescribeFlywheelIterationHeaders,
    body: 'DescribeFlywheelIterationRequest',
    response: {
      200: 'DescribeFlywheelIterationResponse',
      480: 'InvalidRequestException',
      481: 'TooManyRequestsException',
      482: 'ResourceNotFoundException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Retrieve the configuration properties of a flywheel iteration. For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
      operationId: 'DescribeFlywheelIteration',
    },
  })
