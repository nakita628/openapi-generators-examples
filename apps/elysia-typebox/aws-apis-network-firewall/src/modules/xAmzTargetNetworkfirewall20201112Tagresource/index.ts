import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112TagresourceModel } from './model'

export const xAmzTargetNetworkfirewall20201112Tagresource = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=NetworkFirewall_20201112.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetNetworkfirewall20201112TagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'ThrottlingException',
      481: 'InternalServerError',
      482: 'ResourceNotFoundException',
      483: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds the specified tags to the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through Network Firewall: firewalls, firewall policies, and rule groups. </p>',
      operationId: 'TagResource',
    },
  })
