import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  ThrottlingExceptionSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112UntagresourceModel } from './model'

export const xAmzTargetNetworkfirewall20201112Untagresource = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=NetworkFirewall_20201112.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetNetworkfirewall20201112UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'ThrottlingException',
      481: 'InternalServerError',
      482: 'ResourceNotFoundException',
      483: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes the tags with the specified keys from the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can manage tags for the Amazon Web Services resources that you manage through Network Firewall: firewalls, firewall policies, and rule groups. </p>',
      operationId: 'UntagResource',
    },
  })
