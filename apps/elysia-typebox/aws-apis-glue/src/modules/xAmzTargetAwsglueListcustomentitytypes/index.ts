import { Elysia } from 'elysia'
import {
  ContextWordsSchema,
  CustomEntityTypeSchema,
  CustomEntityTypesSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListCustomEntityTypesRequestSchema,
  ListCustomEntityTypesResponseSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PageSizeSchema,
  PaginationTokenSchema,
  TagValueSchema,
  TagsMapSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueListcustomentitytypesModel } from './model'

export const xAmzTargetAwsglueListcustomentitytypes = new Elysia()
  .model({
    ContextWords: ContextWordsSchema,
    CustomEntityType: CustomEntityTypeSchema,
    CustomEntityTypes: CustomEntityTypesSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListCustomEntityTypesRequest: ListCustomEntityTypesRequestSchema,
    ListCustomEntityTypesResponse: ListCustomEntityTypesResponseSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PageSize: PageSizeSchema,
    PaginationToken: PaginationTokenSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.ListCustomEntityTypes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueListcustomentitytypesModel.ListCustomEntityTypesQuery,
    headers: XAmzTargetAwsglueListcustomentitytypesModel.ListCustomEntityTypesHeaders,
    body: 'ListCustomEntityTypesRequest',
    response: {
      200: 'ListCustomEntityTypesResponse',
      480: 'InvalidInputException',
      481: 'OperationTimeoutException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Lists all the custom patterns that have been created.',
      operationId: 'ListCustomEntityTypes',
    },
  })
