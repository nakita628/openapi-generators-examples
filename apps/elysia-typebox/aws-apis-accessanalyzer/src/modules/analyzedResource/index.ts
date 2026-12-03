import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AnalyzedResourceSummarySchema,
  AnalyzedResourcesListSchema,
  InternalServerExceptionSchema,
  ListAnalyzedResourcesResponseSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { AnalyzedResourceModel } from './model'

export const analyzedResource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AnalyzedResourceSummary: AnalyzedResourceSummarySchema,
    AnalyzedResourcesList: AnalyzedResourcesListSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAnalyzedResourcesResponse: ListAnalyzedResourcesResponseSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/analyzed-resource', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: AnalyzedResourceModel.ListAnalyzedResourcesQuery,
    headers: AnalyzedResourceModel.ListAnalyzedResourcesHeaders,
    body: AnalyzedResourceModel.ListAnalyzedResourcesBody,
    response: {
      200: 'ListAnalyzedResourcesResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a list of resources of the specified type that have been analyzed by the specified analyzer..',
      operationId: 'ListAnalyzedResources',
    },
  })
