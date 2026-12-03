import { Elysia } from 'elysia'
import {
  InvalidNextTokenExceptionSchema,
  ListResourcesRequestSchema,
  ListResourcesResultSchema,
  MaxResultsSchema,
  PaginationTokenSchema,
  ProjectIdSchema,
  ProjectNotFoundExceptionSchema,
  ResourceSchema,
  ResourceIdSchema,
  ResourcesResultSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419ListresourcesModel } from './model'

export const xAmzTargetCodestar20170419Listresources = new Elysia()
  .model({
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListResourcesRequest: ListResourcesRequestSchema,
    ListResourcesResult: ListResourcesResultSchema,
    MaxResults: MaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ProjectId: ProjectIdSchema,
    ProjectNotFoundException: ProjectNotFoundExceptionSchema,
    Resource: ResourceSchema,
    ResourceId: ResourceIdSchema,
    ResourcesResult: ResourcesResultSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.ListResources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419ListresourcesModel.ListResourcesHeaders,
    body: 'ListResourcesRequest',
    response: {
      200: 'ListResourcesResult',
      480: 'ProjectNotFoundException',
      481: 'InvalidNextTokenException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Lists resources associated with a project in AWS CodeStar.',
      operationId: 'ListResources',
    },
  })
