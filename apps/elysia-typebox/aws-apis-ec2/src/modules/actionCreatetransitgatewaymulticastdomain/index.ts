import { Elysia, t } from 'elysia'
import {
  AutoAcceptSharedAssociationsValueSchema,
  Igmpv2SupportValueSchema,
  ResourceTypeSchema,
  StaticSourcesSupportValueSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatetransitgatewaymulticastdomainModel } from './model'

export const actionCreatetransitgatewaymulticastdomain = new Elysia()
  .model({
    AutoAcceptSharedAssociationsValue: AutoAcceptSharedAssociationsValueSchema,
    Igmpv2SupportValue: Igmpv2SupportValueSchema,
    ResourceType: ResourceTypeSchema,
    StaticSourcesSupportValue: StaticSourcesSupportValueSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateTransitGatewayMulticastDomain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatetransitgatewaymulticastdomainModel.GET_CreateTransitGatewayMulticastDomainQuery,
    headers:
      ActionCreatetransitgatewaymulticastdomainModel.GET_CreateTransitGatewayMulticastDomainHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a multicast domain using the specified transit gateway.</p> <p>The transit gateway must be in the available state before you create a domain. Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeTransitGateways.html">DescribeTransitGateways</a> to see the state of transit gateway.</p>',
      operationId: 'GET_CreateTransitGatewayMulticastDomain',
    },
  })
  .post('/#Action=CreateTransitGatewayMulticastDomain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatetransitgatewaymulticastdomainModel.POST_CreateTransitGatewayMulticastDomainQuery,
    headers:
      ActionCreatetransitgatewaymulticastdomainModel.POST_CreateTransitGatewayMulticastDomainHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a multicast domain using the specified transit gateway.</p> <p>The transit gateway must be in the available state before you create a domain. Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeTransitGateways.html">DescribeTransitGateways</a> to see the state of transit gateway.</p>',
      operationId: 'POST_CreateTransitGatewayMulticastDomain',
    },
  })
