import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BatchDeleteFeaturedResultsSetErrorSchema,
  BatchDeleteFeaturedResultsSetErrorsSchema,
  BatchDeleteFeaturedResultsSetRequestSchema,
  BatchDeleteFeaturedResultsSetResponseSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
  FeaturedResultsSetIdSchema,
  FeaturedResultsSetIdListSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceBatchdeletefeaturedresultssetModel } from './model'

export const xAmzTargetAwskendrafrontendserviceBatchdeletefeaturedresultsset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BatchDeleteFeaturedResultsSetError: BatchDeleteFeaturedResultsSetErrorSchema,
    BatchDeleteFeaturedResultsSetErrors: BatchDeleteFeaturedResultsSetErrorsSchema,
    BatchDeleteFeaturedResultsSetRequest: BatchDeleteFeaturedResultsSetRequestSchema,
    BatchDeleteFeaturedResultsSetResponse: BatchDeleteFeaturedResultsSetResponseSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
    FeaturedResultsSetId: FeaturedResultsSetIdSchema,
    FeaturedResultsSetIdList: FeaturedResultsSetIdListSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceBatchdeletefeaturedresultssetModel.BatchDeleteFeaturedResultsSetHeaders,
      body: 'BatchDeleteFeaturedResultsSetRequest',
      response: {
        200: 'BatchDeleteFeaturedResultsSetResponse',
        480: 'ResourceNotFoundException',
        481: 'AccessDeniedException',
        482: 'ValidationException',
        483: 'ThrottlingException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          "Removes one or more sets of featured results. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
        operationId: 'BatchDeleteFeaturedResultsSet',
      },
    },
  )
