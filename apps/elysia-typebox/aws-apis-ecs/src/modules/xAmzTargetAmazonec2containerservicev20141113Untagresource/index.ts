import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  ClusterNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerExceptionSchema,
  StringSchema,
  TagKeySchema,
  TagKeysSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113UntagresourceModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Untagresource = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    ClusterNotFoundException: ClusterNotFoundExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    TagKey: TagKeySchema,
    TagKeys: TagKeysSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UntagResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAmazonec2containerservicev20141113UntagresourceModel.UntagResourceHeaders,
      body: 'UntagResourceRequest',
      response: {
        200: 'UntagResourceResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'ClusterNotFoundException',
        483: 'ResourceNotFoundException',
        484: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description: 'Deletes specified tags from a resource.',
        operationId: 'UntagResource',
      },
    },
  )
