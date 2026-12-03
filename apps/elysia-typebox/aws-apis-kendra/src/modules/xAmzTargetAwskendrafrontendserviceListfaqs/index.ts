import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  FaqFileFormatSchema,
  FaqIdSchema,
  FaqNameSchema,
  FaqStatusSchema,
  FaqSummarySchema,
  FaqSummaryItemsSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  LanguageCodeSchema,
  ListFaqsRequestSchema,
  ListFaqsResponseSchema,
  MaxResultsIntegerForListFaqsRequestSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceListfaqsModel } from './model'

export const xAmzTargetAwskendrafrontendserviceListfaqs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    FaqFileFormat: FaqFileFormatSchema,
    FaqId: FaqIdSchema,
    FaqName: FaqNameSchema,
    FaqStatus: FaqStatusSchema,
    FaqSummary: FaqSummarySchema,
    FaqSummaryItems: FaqSummaryItemsSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    ListFaqsRequest: ListFaqsRequestSchema,
    ListFaqsResponse: ListFaqsResponseSchema,
    MaxResultsIntegerForListFaqsRequest: MaxResultsIntegerForListFaqsRequestSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.ListFaqs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwskendrafrontendserviceListfaqsModel.ListFaqsQuery,
    headers: XAmzTargetAwskendrafrontendserviceListfaqsModel.ListFaqsHeaders,
    body: 'ListFaqsRequest',
    response: {
      200: 'ListFaqsResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Gets a list of FAQ lists associated with an index.',
      operationId: 'ListFaqs',
    },
  })
