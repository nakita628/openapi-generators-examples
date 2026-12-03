import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AnomalyDetectorDescriptionSchema,
  AnomalyDetectorNameSchema,
  AnomalyDetectorStatusSchema,
  AnomalyDetectorSummarySchema,
  AnomalyDetectorSummaryListSchema,
  ArnSchema,
  InternalServerExceptionSchema,
  ListAnomalyDetectorsResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListanomalydetectorsModel } from './model'

export const listanomalydetectors = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AnomalyDetectorDescription: AnomalyDetectorDescriptionSchema,
    AnomalyDetectorName: AnomalyDetectorNameSchema,
    AnomalyDetectorStatus: AnomalyDetectorStatusSchema,
    AnomalyDetectorSummary: AnomalyDetectorSummarySchema,
    AnomalyDetectorSummaryList: AnomalyDetectorSummaryListSchema,
    Arn: ArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAnomalyDetectorsResponse: ListAnomalyDetectorsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ListAnomalyDetectors', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListanomalydetectorsModel.ListAnomalyDetectorsQuery,
    headers: ListanomalydetectorsModel.ListAnomalyDetectorsHeaders,
    body: ListanomalydetectorsModel.ListAnomalyDetectorsBody,
    response: {
      200: 'ListAnomalyDetectorsResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'TooManyRequestsException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the detectors in the current AWS Region.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
      operationId: 'ListAnomalyDetectors',
    },
  })
