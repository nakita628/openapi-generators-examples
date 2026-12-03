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
  UnsupportedCommandExceptionSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceUntagresourceModel } from './model'

export const xAmzTargetSpencerfrontendserviceUntagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidTagParameterException: InvalidTagParameterExceptionSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSpencerfrontendserviceUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'InvalidParameterException',
      481: 'InvalidTagParameterException',
      482: 'TooManyTagsException',
      483: 'RepositoryNotFoundException',
      484: 'UnsupportedCommandException',
      485: 'ServerException',
    },
    detail: {
      tags: [],
      description: 'Deletes specified tags from a resource.',
      operationId: 'UntagResource',
    },
  })
