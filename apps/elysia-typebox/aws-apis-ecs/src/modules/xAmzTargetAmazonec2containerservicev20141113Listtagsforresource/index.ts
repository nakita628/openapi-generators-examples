import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  ClusterNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ServerExceptionSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113ListtagsforresourceModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Listtagsforresource = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    ClusterNotFoundException: ClusterNotFoundExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTagsForResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerservicev20141113ListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceRequest',
      response: {
        200: 'ListTagsForResourceResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'ClusterNotFoundException',
        483: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description: 'List the tags for an Amazon ECS resource.',
        operationId: 'ListTagsForResource',
      },
    },
  )
