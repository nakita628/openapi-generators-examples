import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidParameterExceptionSchema,
  InvalidTagParameterExceptionSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  TooManyTagsExceptionSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921UntagresourceModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Untagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidTagParameterException: InvalidTagParameterExceptionSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAmazonec2containerregistryV20150921UntagresourceModel.UntagResourceHeaders,
      body: 'UntagResourceRequest',
      response: {
        200: 'UntagResourceResponse',
        480: 'InvalidParameterException',
        481: 'InvalidTagParameterException',
        482: 'TooManyTagsException',
        483: 'RepositoryNotFoundException',
        484: 'ServerException',
      },
      detail: {
        tags: [],
        description: 'Deletes specified tags from a resource.',
        operationId: 'UntagResource',
      },
    },
  )
