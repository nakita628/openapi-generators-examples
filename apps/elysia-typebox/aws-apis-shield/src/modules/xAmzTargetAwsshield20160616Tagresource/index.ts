import { Elysia } from 'elysia'
import {
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidResourceExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616TagresourceModel } from './model'

export const xAmzTargetAwsshield20160616Tagresource = new Elysia()
  .model({
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616TagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'InternalErrorException',
      481: 'InvalidResourceException',
      482: 'InvalidParameterException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Adds or updates tags for a resource in Shield.',
      operationId: 'TagResource',
    },
  })
