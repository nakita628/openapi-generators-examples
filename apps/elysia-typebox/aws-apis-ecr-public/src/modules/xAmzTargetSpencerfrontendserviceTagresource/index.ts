import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidParameterExceptionSchema,
  InvalidTagParameterExceptionSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TooManyTagsExceptionSchema,
  UnsupportedCommandExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceTagresourceModel } from './model'

export const xAmzTargetSpencerfrontendserviceTagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidTagParameterException: InvalidTagParameterExceptionSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSpencerfrontendserviceTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'InvalidParameterException',
      481: 'InvalidTagParameterException',
      482: 'TooManyTagsException',
      483: 'RepositoryNotFoundException',
      484: 'UnsupportedCommandException',
      485: 'ServerException',
    },
    detail: {
      tags: [],
      description:
        "Associates the specified tags to a resource with the specified <code>resourceArn</code>. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted.",
      operationId: 'TagResource',
    },
  })
