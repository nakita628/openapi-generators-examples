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
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921TagresourceModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Tagresource = new Elysia()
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
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAmazonec2containerregistryV20150921TagresourceModel.TagResourceHeaders,
      body: 'TagResourceRequest',
      response: {
        200: 'TagResourceResponse',
        480: 'InvalidParameterException',
        481: 'InvalidTagParameterException',
        482: 'TooManyTagsException',
        483: 'RepositoryNotFoundException',
        484: 'ServerException',
      },
      detail: {
        tags: [],
        description:
          'Adds specified tags to a resource with the specified ARN. Existing tags on a resource are not changed if they are not specified in the request parameters.',
        operationId: 'TagResource',
      },
    },
  )
