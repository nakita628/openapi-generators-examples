import { Elysia } from 'elysia'
import {
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidResourceExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616UntagresourceModel } from './model'

export const xAmzTargetAwsshield20160616Untagresource = new Elysia()
  .model({
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'InternalErrorException',
      481: 'InvalidResourceException',
      482: 'InvalidParameterException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Removes tags from a resource in Shield.',
      operationId: 'UntagResource',
    },
  })
