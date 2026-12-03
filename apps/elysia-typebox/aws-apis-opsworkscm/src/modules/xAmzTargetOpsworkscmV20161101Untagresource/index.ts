import { Elysia } from 'elysia'
import {
  AWSOpsWorksCMResourceArnSchema,
  InvalidStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworkscmV20161101UntagresourceModel } from './model'

export const xAmzTargetOpsworkscmV20161101Untagresource = new Elysia()
  .model({
    AWSOpsWorksCMResourceArn: AWSOpsWorksCMResourceArnSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworkscmV20161101UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InvalidStateException',
    },
    detail: {
      tags: [],
      description: 'Removes specified tags from an AWS OpsWorks-CM server or backup.',
      operationId: 'UntagResource',
    },
  })
