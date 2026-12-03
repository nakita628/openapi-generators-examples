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
  UnsupportedCommandExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceListtagsforresourceModel } from './model'

export const xAmzTargetSpencerfrontendserviceListtagsforresource = new Elysia()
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
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSpencerfrontendserviceListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'InvalidParameterException',
      481: 'RepositoryNotFoundException',
      482: 'UnsupportedCommandException',
      483: 'ServerException',
    },
    detail: {
      tags: [],
      description: 'List the tags for an Amazon ECR Public resource.',
      operationId: 'ListTagsForResource',
    },
  })
