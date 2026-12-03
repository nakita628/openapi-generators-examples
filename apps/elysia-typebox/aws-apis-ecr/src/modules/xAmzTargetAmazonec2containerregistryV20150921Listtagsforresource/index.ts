import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidParameterExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921ListtagsforresourceModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Listtagsforresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921ListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceRequest',
      response: {
        200: 'ListTagsForResourceResponse',
        480: 'InvalidParameterException',
        481: 'RepositoryNotFoundException',
        482: 'ServerException',
      },
      detail: {
        tags: [],
        description: 'List the tags for an Amazon ECR resource.',
        operationId: 'ListTagsForResource',
      },
    },
  )
