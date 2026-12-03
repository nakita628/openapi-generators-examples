import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AmazonResourceNameSchema,
  IllegalArgumentExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  NoSuchResourceExceptionSchema,
  OutputTagsSchema,
  ServiceExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetServicequotasv20190624ListtagsforresourceModel } from './model'

export const xAmzTargetServicequotasv20190624Listtagsforresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AmazonResourceName: AmazonResourceNameSchema,
    IllegalArgumentException: IllegalArgumentExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    NoSuchResourceException: NoSuchResourceExceptionSchema,
    OutputTags: OutputTagsSchema,
    ServiceException: ServiceExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetServicequotasv20190624ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'TooManyRequestsException',
      481: 'NoSuchResourceException',
      482: 'IllegalArgumentException',
      483: 'AccessDeniedException',
      484: 'ServiceException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of the tags assigned to the specified applied quota.',
      operationId: 'ListTagsForResource',
    },
  })
