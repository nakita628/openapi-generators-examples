import { Elysia } from 'elysia'
import {
  ClusterNotFoundFaultSchema,
  InvalidARNFaultSchema,
  InvalidClusterStateFaultSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ListTagsRequestSchema,
  ListTagsResponseSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondaxv3ListtagsModel } from './model'

export const xAmzTargetAmazondaxv3Listtags = new Elysia()
  .model({
    ClusterNotFoundFault: ClusterNotFoundFaultSchema,
    InvalidARNFault: InvalidARNFaultSchema,
    InvalidClusterStateFault: InvalidClusterStateFaultSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ListTagsRequest: ListTagsRequestSchema,
    ListTagsResponse: ListTagsResponseSchema,
    ServiceLinkedRoleNotFoundFault: ServiceLinkedRoleNotFoundFaultSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
  })
  .post('/#X-Amz-Target=AmazonDAXV3.ListTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondaxv3ListtagsModel.ListTagsHeaders,
    body: 'ListTagsRequest',
    response: {
      200: 'ListTagsResponse',
      480: 'ClusterNotFoundFault',
      481: 'InvalidARNFault',
      482: 'InvalidClusterStateFault',
      483: 'ServiceLinkedRoleNotFoundFault',
      484: 'InvalidParameterValueException',
      485: 'InvalidParameterCombinationException',
    },
    detail: {
      tags: [],
      description:
        'List all of the tags for a DAX cluster. You can call <code>ListTags</code> up to 10 times per second, per account.',
      operationId: 'ListTags',
    },
  })
