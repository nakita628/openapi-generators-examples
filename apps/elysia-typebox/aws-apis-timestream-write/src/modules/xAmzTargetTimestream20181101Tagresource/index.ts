import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  InvalidEndpointExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101TagresourceModel } from './model'

export const xAmzTargetTimestream20181101Tagresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTimestream20181101TagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'ServiceQuotaExceededException',
      482: 'ThrottlingException',
      483: 'ValidationException',
      484: 'InvalidEndpointException',
    },
    detail: {
      tags: [],
      description:
        ' Associates a set of tags with a Timestream resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. ',
      operationId: 'TagResource',
    },
  })
