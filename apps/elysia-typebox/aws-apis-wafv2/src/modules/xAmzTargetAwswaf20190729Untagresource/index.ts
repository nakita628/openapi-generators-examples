import { Elysia } from 'elysia'
import {
  ResourceArnSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFTagOperationExceptionSchema,
  WAFTagOperationInternalErrorExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729UntagresourceModel } from './model'

export const xAmzTargetAwswaf20190729Untagresource = new Elysia()
  .model({
    ResourceArn: ResourceArnSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFTagOperationException: WAFTagOperationExceptionSchema,
    WAFTagOperationInternalErrorException: WAFTagOperationInternalErrorExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFNonexistentItemException',
      483: 'WAFTagOperationException',
      484: 'WAFTagOperationInternalErrorException',
      485: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        'Disassociates tags from an Amazon Web Services resource. Tags are key:value pairs that you can associate with Amazon Web Services resources. For example, the tag key might be "customer" and the tag value might be "companyA." You can specify one or more tags to add to each container. You can add up to 50 tags to each Amazon Web Services resource.',
      operationId: 'UntagResource',
    },
  })
