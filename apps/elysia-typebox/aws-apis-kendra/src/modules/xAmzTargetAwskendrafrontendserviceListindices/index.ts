import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  IndexConfigurationSummarySchema,
  IndexConfigurationSummaryListSchema,
  IndexEditionSchema,
  IndexIdSchema,
  IndexNameSchema,
  IndexStatusSchema,
  InternalServerExceptionSchema,
  ListIndicesRequestSchema,
  ListIndicesResponseSchema,
  MaxResultsIntegerForListIndicesRequestSchema,
  NextTokenSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceListindicesModel } from './model'

export const xAmzTargetAwskendrafrontendserviceListindices = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    IndexConfigurationSummary: IndexConfigurationSummarySchema,
    IndexConfigurationSummaryList: IndexConfigurationSummaryListSchema,
    IndexEdition: IndexEditionSchema,
    IndexId: IndexIdSchema,
    IndexName: IndexNameSchema,
    IndexStatus: IndexStatusSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListIndicesRequest: ListIndicesRequestSchema,
    ListIndicesResponse: ListIndicesResponseSchema,
    MaxResultsIntegerForListIndicesRequest: MaxResultsIntegerForListIndicesRequestSchema,
    NextToken: NextTokenSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.ListIndices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwskendrafrontendserviceListindicesModel.ListIndicesQuery,
    headers: XAmzTargetAwskendrafrontendserviceListindicesModel.ListIndicesHeaders,
    body: 'ListIndicesRequest',
    response: {
      200: 'ListIndicesResponse',
      480: 'ValidationException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Lists the Amazon Kendra indexes that you created.',
      operationId: 'ListIndices',
    },
  })
