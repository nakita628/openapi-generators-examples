import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  InvalidEndpointExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  ThrottlingExceptionSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101UntagresourceModel } from './model'

export const xAmzTargetTimestream20181101Untagresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTimestream20181101UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'ValidationException',
      481: 'ServiceQuotaExceededException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'InvalidEndpointException',
    },
    detail: {
      tags: [],
      description: ' Removes the association of tags from a Timestream resource. ',
      operationId: 'UntagResource',
    },
  })
