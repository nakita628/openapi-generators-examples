import { Elysia } from 'elysia'
import {
  CloudHsmAccessDeniedExceptionSchema,
  CloudHsmInternalFailureExceptionSchema,
  CloudHsmInvalidRequestExceptionSchema,
  CloudHsmResourceNotFoundExceptionSchema,
  CloudHsmServiceExceptionSchema,
  CloudHsmTagExceptionSchema,
  ResourceIdSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetBaldrapiserviceTagresourceModel } from './model'

export const xAmzTargetBaldrapiserviceTagresource = new Elysia()
  .model({
    CloudHsmAccessDeniedException: CloudHsmAccessDeniedExceptionSchema,
    CloudHsmInternalFailureException: CloudHsmInternalFailureExceptionSchema,
    CloudHsmInvalidRequestException: CloudHsmInvalidRequestExceptionSchema,
    CloudHsmResourceNotFoundException: CloudHsmResourceNotFoundExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    CloudHsmTagException: CloudHsmTagExceptionSchema,
    ResourceId: ResourceIdSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=BaldrApiService.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetBaldrapiserviceTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'CloudHsmAccessDeniedException',
      481: 'CloudHsmInternalFailureException',
      482: 'CloudHsmInvalidRequestException',
      483: 'CloudHsmResourceNotFoundException',
      484: 'CloudHsmServiceException',
      485: 'CloudHsmTagException',
    },
    detail: {
      tags: [],
      description: 'Adds or overwrites one or more tags for the specified AWS CloudHSM cluster.',
      operationId: 'TagResource',
    },
  })
