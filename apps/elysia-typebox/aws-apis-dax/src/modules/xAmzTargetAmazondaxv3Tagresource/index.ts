import { Elysia } from 'elysia'
import {
  ClusterNotFoundFaultSchema,
  InvalidARNFaultSchema,
  InvalidClusterStateFaultSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagQuotaPerResourceExceededSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondaxv3TagresourceModel } from './model'

export const xAmzTargetAmazondaxv3Tagresource = new Elysia()
  .model({
    ClusterNotFoundFault: ClusterNotFoundFaultSchema,
    InvalidARNFault: InvalidARNFaultSchema,
    InvalidClusterStateFault: InvalidClusterStateFaultSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ServiceLinkedRoleNotFoundFault: ServiceLinkedRoleNotFoundFaultSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagQuotaPerResourceExceeded: TagQuotaPerResourceExceededSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonDAXV3.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondaxv3TagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'ClusterNotFoundFault',
      481: 'TagQuotaPerResourceExceeded',
      482: 'InvalidARNFault',
      483: 'InvalidClusterStateFault',
      484: 'ServiceLinkedRoleNotFoundFault',
      485: 'InvalidParameterValueException',
      486: 'InvalidParameterCombinationException',
    },
    detail: {
      tags: [],
      description:
        'Associates a set of tags with a DAX resource. You can call <code>TagResource</code> up to 5 times per second, per account. ',
      operationId: 'TagResource',
    },
  })
