import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AmazonResourceNameSchema,
  IllegalArgumentExceptionSchema,
  InputTagsSchema,
  NoSuchResourceExceptionSchema,
  ServiceExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagPolicyViolationExceptionSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TooManyRequestsExceptionSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetServicequotasv20190624TagresourceModel } from './model'

export const xAmzTargetServicequotasv20190624Tagresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AmazonResourceName: AmazonResourceNameSchema,
    IllegalArgumentException: IllegalArgumentExceptionSchema,
    InputTags: InputTagsSchema,
    NoSuchResourceException: NoSuchResourceExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagPolicyViolationException: TagPolicyViolationExceptionSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post('/#X-Amz-Target=ServiceQuotasV20190624.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetServicequotasv20190624TagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'TooManyRequestsException',
      481: 'NoSuchResourceException',
      482: 'TooManyTagsException',
      483: 'TagPolicyViolationException',
      484: 'IllegalArgumentException',
      485: 'AccessDeniedException',
      486: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Adds tags to the specified applied quota. You can include one or more tags to add to the quota.',
      operationId: 'TagResource',
    },
  })
