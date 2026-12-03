import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ListThesauriRequestSchema,
  ListThesauriResponseSchema,
  MaxResultsIntegerForListThesauriRequestSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThesaurusIdSchema,
  ThesaurusNameSchema,
  ThesaurusStatusSchema,
  ThesaurusSummarySchema,
  ThesaurusSummaryItemsSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceListthesauriModel } from './model'

export const xAmzTargetAwskendrafrontendserviceListthesauri = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListThesauriRequest: ListThesauriRequestSchema,
    ListThesauriResponse: ListThesauriResponseSchema,
    MaxResultsIntegerForListThesauriRequest: MaxResultsIntegerForListThesauriRequestSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThesaurusId: ThesaurusIdSchema,
    ThesaurusName: ThesaurusNameSchema,
    ThesaurusStatus: ThesaurusStatusSchema,
    ThesaurusSummary: ThesaurusSummarySchema,
    ThesaurusSummaryItems: ThesaurusSummaryItemsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.ListThesauri', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwskendrafrontendserviceListthesauriModel.ListThesauriQuery,
    headers: XAmzTargetAwskendrafrontendserviceListthesauriModel.ListThesauriHeaders,
    body: 'ListThesauriRequest',
    response: {
      200: 'ListThesauriResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Lists the thesauri for an index.',
      operationId: 'ListThesauri',
    },
  })
