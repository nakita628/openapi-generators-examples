import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  ClusterNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerExceptionSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113TagresourceModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Tagresource = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    ClusterNotFoundException: ClusterNotFoundExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.TagResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAmazonec2containerservicev20141113TagresourceModel.TagResourceHeaders,
      body: 'TagResourceRequest',
      response: {
        200: 'TagResourceResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'ClusterNotFoundException',
        483: 'ResourceNotFoundException',
        484: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          "Associates the specified tags to a resource with the specified <code>resourceArn</code>. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags that are associated with that resource are deleted as well.",
        operationId: 'TagResource',
      },
    },
  )
