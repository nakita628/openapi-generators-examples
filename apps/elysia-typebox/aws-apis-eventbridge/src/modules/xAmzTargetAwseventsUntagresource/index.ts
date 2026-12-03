import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  InternalExceptionSchema,
  ManagedRuleExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsUntagresourceModel } from './model'

export const xAmzTargetAwseventsUntagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InternalException: InternalExceptionSchema,
    ManagedRuleException: ManagedRuleExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalException',
      482: 'ConcurrentModificationException',
      483: 'ManagedRuleException',
    },
    detail: {
      tags: [],
      description:
        'Removes one or more tags from the specified EventBridge resource. In Amazon EventBridge (CloudWatch Events), rules and event buses can be tagged.',
      operationId: 'UntagResource',
    },
  })
