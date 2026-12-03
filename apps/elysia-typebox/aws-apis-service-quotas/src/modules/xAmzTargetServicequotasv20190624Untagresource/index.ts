import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AmazonResourceNameSchema,
  IllegalArgumentExceptionSchema,
  InputTagKeysSchema,
  NoSuchResourceExceptionSchema,
  ServiceExceptionSchema,
  TagKeySchema,
  TooManyRequestsExceptionSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetServicequotasv20190624UntagresourceModel } from './model'

export const xAmzTargetServicequotasv20190624Untagresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AmazonResourceName: AmazonResourceNameSchema,
    IllegalArgumentException: IllegalArgumentExceptionSchema,
    InputTagKeys: InputTagKeysSchema,
    NoSuchResourceException: NoSuchResourceExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TagKey: TagKeySchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=ServiceQuotasV20190624.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetServicequotasv20190624UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'TooManyRequestsException',
      481: 'NoSuchResourceException',
      482: 'IllegalArgumentException',
      483: 'AccessDeniedException',
      484: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Removes tags from the specified applied quota. You can specify one or more tags to remove.',
      operationId: 'UntagResource',
    },
  })
