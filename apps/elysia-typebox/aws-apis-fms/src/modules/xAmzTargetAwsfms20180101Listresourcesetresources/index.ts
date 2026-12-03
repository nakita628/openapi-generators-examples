import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  IdentifierSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  ListResourceSetResourcesRequestSchema,
  ListResourceSetResourcesResponseSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  ResourceSchema,
  ResourceIdSchema,
  ResourceListSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101ListresourcesetresourcesModel } from './model'

export const xAmzTargetAwsfms20180101Listresourcesetresources = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    Identifier: IdentifierSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ListResourceSetResourcesRequest: ListResourceSetResourcesRequestSchema,
    ListResourceSetResourcesResponse: ListResourceSetResourcesResponseSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    Resource: ResourceSchema,
    ResourceId: ResourceIdSchema,
    ResourceList: ResourceListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101ListresourcesetresourcesModel.ListResourceSetResourcesHeaders,
    body: 'ListResourceSetResourcesRequest',
    response: {
      200: 'ListResourceSetResourcesResponse',
      480: 'InvalidOperationException',
      481: 'InternalErrorException',
      482: 'InvalidInputException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns an array of resources that are currently associated to a resource set.',
      operationId: 'ListResourceSetResources',
    },
  })
