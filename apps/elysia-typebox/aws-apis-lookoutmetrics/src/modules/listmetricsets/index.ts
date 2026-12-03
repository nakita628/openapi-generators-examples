import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  InternalServerExceptionSchema,
  ListMetricSetsResponseSchema,
  MetricSetDescriptionSchema,
  MetricSetNameSchema,
  MetricSetSummarySchema,
  MetricSetSummaryListSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListmetricsetsModel } from './model'

export const listmetricsets = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListMetricSetsResponse: ListMetricSetsResponseSchema,
    MetricSetDescription: MetricSetDescriptionSchema,
    MetricSetName: MetricSetNameSchema,
    MetricSetSummary: MetricSetSummarySchema,
    MetricSetSummaryList: MetricSetSummaryListSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ListMetricSets', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListmetricsetsModel.ListMetricSetsQuery,
    headers: ListmetricsetsModel.ListMetricSetsHeaders,
    body: ListmetricsetsModel.ListMetricSetsBody,
    response: {
      200: 'ListMetricSetsResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'TooManyRequestsException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the datasets in the current AWS Region.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
      operationId: 'ListMetricSets',
    },
  })
