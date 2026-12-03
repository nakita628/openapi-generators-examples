import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TaggableResourceArnSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceListtagsforresourceModel } from './model'

export const xAmzTargetSwbexternalserviceListtagsforresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TaggableResourceArn: TaggableResourceArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SWBExternalService.ListTagsForResource', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSwbexternalserviceListtagsforresourceModel.ListTagsForResourceQuery,
    headers: XAmzTargetSwbexternalserviceListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Lists the tags that are attached to a specified resource.',
      operationId: 'ListTagsForResource',
    },
  })
