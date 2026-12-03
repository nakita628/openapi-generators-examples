import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  OrganizationStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceTagresourceModel } from './model'

export const xAmzTargetWorkmailserviceTagresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'TooManyTagsException',
      482: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Applies the specified tags to the specified WorkMailorganization resource.',
      operationId: 'TagResource',
    },
  })
