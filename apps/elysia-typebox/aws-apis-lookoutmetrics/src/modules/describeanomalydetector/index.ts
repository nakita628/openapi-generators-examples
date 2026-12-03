import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AnomalyDetectorConfigSummarySchema,
  AnomalyDetectorDescriptionSchema,
  AnomalyDetectorFailureTypeSchema,
  AnomalyDetectorNameSchema,
  AnomalyDetectorStatusSchema,
  ArnSchema,
  DescribeAnomalyDetectorResponseSchema,
  ErrorMessageSchema,
  FrequencySchema,
  InternalServerExceptionSchema,
  KmsKeyArnSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DescribeanomalydetectorModel } from './model'

export const describeanomalydetector = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AnomalyDetectorConfigSummary: AnomalyDetectorConfigSummarySchema,
    AnomalyDetectorDescription: AnomalyDetectorDescriptionSchema,
    AnomalyDetectorFailureType: AnomalyDetectorFailureTypeSchema,
    AnomalyDetectorName: AnomalyDetectorNameSchema,
    AnomalyDetectorStatus: AnomalyDetectorStatusSchema,
    Arn: ArnSchema,
    DescribeAnomalyDetectorResponse: DescribeAnomalyDetectorResponseSchema,
    ErrorMessage: ErrorMessageSchema,
    Frequency: FrequencySchema,
    InternalServerException: InternalServerExceptionSchema,
    KmsKeyArn: KmsKeyArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DescribeAnomalyDetector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribeanomalydetectorModel.DescribeAnomalyDetectorHeaders,
    body: DescribeanomalydetectorModel.DescribeAnomalyDetectorBody,
    response: {
      200: 'DescribeAnomalyDetectorResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes a detector.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
      operationId: 'DescribeAnomalyDetector',
    },
  })
