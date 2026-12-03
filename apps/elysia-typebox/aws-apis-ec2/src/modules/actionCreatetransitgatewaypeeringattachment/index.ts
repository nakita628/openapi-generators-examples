import { Elysia, t } from 'elysia'
import {
  DynamicRoutingValueSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatetransitgatewaypeeringattachmentModel } from './model'

export const actionCreatetransitgatewaypeeringattachment = new Elysia()
  .model({
    DynamicRoutingValue: DynamicRoutingValueSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateTransitGatewayPeeringAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatetransitgatewaypeeringattachmentModel.GET_CreateTransitGatewayPeeringAttachmentQuery,
    headers:
      ActionCreatetransitgatewaypeeringattachmentModel.GET_CreateTransitGatewayPeeringAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Requests a transit gateway peering attachment between the specified transit gateway (requester) and a peer transit gateway (accepter). The peer transit gateway can be in your account or a different Amazon Web Services account.</p> <p>After you create the peering attachment, the owner of the accepter transit gateway must accept the attachment request.</p>',
      operationId: 'GET_CreateTransitGatewayPeeringAttachment',
    },
  })
  .post('/#Action=CreateTransitGatewayPeeringAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatetransitgatewaypeeringattachmentModel.POST_CreateTransitGatewayPeeringAttachmentQuery,
    headers:
      ActionCreatetransitgatewaypeeringattachmentModel.POST_CreateTransitGatewayPeeringAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Requests a transit gateway peering attachment between the specified transit gateway (requester) and a peer transit gateway (accepter). The peer transit gateway can be in your account or a different Amazon Web Services account.</p> <p>After you create the peering attachment, the owner of the accepter transit gateway must accept the attachment request.</p>',
      operationId: 'POST_CreateTransitGatewayPeeringAttachment',
    },
  })
