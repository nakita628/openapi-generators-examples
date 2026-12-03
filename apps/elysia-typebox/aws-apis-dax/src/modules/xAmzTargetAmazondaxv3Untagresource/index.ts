import { Elysia } from 'elysia'
import {
  ClusterNotFoundFaultSchema,
  InvalidARNFaultSchema,
  InvalidClusterStateFaultSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidParameterValueExceptionSchema,
  KeyListSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagNotFoundFaultSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondaxv3UntagresourceModel } from './model'

export const xAmzTargetAmazondaxv3Untagresource = new Elysia()
  .model({
    ClusterNotFoundFault: ClusterNotFoundFaultSchema,
    InvalidARNFault: InvalidARNFaultSchema,
    InvalidClusterStateFault: InvalidClusterStateFaultSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    KeyList: KeyListSchema,
    ServiceLinkedRoleNotFoundFault: ServiceLinkedRoleNotFoundFaultSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagNotFoundFault: TagNotFoundFaultSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonDAXV3.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondaxv3UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'ClusterNotFoundFault',
      481: 'InvalidARNFault',
      482: 'TagNotFoundFault',
      483: 'InvalidClusterStateFault',
      484: 'ServiceLinkedRoleNotFoundFault',
      485: 'InvalidParameterValueException',
      486: 'InvalidParameterCombinationException',
    },
    detail: {
      tags: [],
      description:
        'Removes the association of tags from a DAX resource. You can call <code>UntagResource</code> up to 5 times per second, per account. ',
      operationId: 'UntagResource',
    },
  })
