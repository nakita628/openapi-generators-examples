import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  GlueResourceArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  TagKeySchema,
  TagKeysListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueUntagresourceModel } from './model'

export const xAmzTargetAwsglueUntagresource = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    TagKey: TagKeySchema,
    TagKeysList: TagKeysListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'EntityNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Removes tags from a resource.',
      operationId: 'UntagResource',
    },
  })
