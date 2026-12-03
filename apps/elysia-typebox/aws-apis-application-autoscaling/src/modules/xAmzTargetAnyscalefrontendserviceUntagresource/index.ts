import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAnyscalefrontendserviceUntagresourceModel } from './model'

export const xAmzTargetAnyscalefrontendserviceUntagresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AnyScaleFrontendService.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAnyscalefrontendserviceUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Deletes tags from an Application Auto Scaling scalable target. To delete a tag, specify the tag key and the Application Auto Scaling scalable target.',
      operationId: 'UntagResource',
    },
  })
