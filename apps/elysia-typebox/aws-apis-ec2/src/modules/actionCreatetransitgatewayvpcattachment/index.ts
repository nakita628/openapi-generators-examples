import { Elysia, t } from 'elysia'
import {
  ApplianceModeSupportValueSchema,
  DnsSupportValueSchema,
  Ipv6SupportValueSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatetransitgatewayvpcattachmentModel } from './model'

export const actionCreatetransitgatewayvpcattachment = new Elysia()
  .model({
    ApplianceModeSupportValue: ApplianceModeSupportValueSchema,
    DnsSupportValue: DnsSupportValueSchema,
    Ipv6SupportValue: Ipv6SupportValueSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateTransitGatewayVpcAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetransitgatewayvpcattachmentModel.GET_CreateTransitGatewayVpcAttachmentQuery,
    headers:
      ActionCreatetransitgatewayvpcattachmentModel.GET_CreateTransitGatewayVpcAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Attaches the specified VPC to the specified transit gateway.</p> <p>If you attach a VPC with a CIDR range that overlaps the CIDR range of a VPC that is already attached, the new VPC CIDR range is not propagated to the default propagation route table.</p> <p>To send VPC traffic to an attached transit gateway, add a route to the VPC route table using <a>CreateRoute</a>.</p>',
      operationId: 'GET_CreateTransitGatewayVpcAttachment',
    },
  })
  .post('/#Action=CreateTransitGatewayVpcAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetransitgatewayvpcattachmentModel.POST_CreateTransitGatewayVpcAttachmentQuery,
    headers:
      ActionCreatetransitgatewayvpcattachmentModel.POST_CreateTransitGatewayVpcAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Attaches the specified VPC to the specified transit gateway.</p> <p>If you attach a VPC with a CIDR range that overlaps the CIDR range of a VPC that is already attached, the new VPC CIDR range is not propagated to the default propagation route table.</p> <p>To send VPC traffic to an attached transit gateway, add a route to the VPC route table using <a>CreateRoute</a>.</p>',
      operationId: 'POST_CreateTransitGatewayVpcAttachment',
    },
  })
