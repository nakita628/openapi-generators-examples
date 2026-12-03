import { Elysia, t } from 'elysia'
import { ActionAssociatetransitgatewaymulticastdomainModel } from './model'

export const actionAssociatetransitgatewaymulticastdomain = new Elysia()
  .get('/#Action=AssociateTransitGatewayMulticastDomain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAssociatetransitgatewaymulticastdomainModel.GET_AssociateTransitGatewayMulticastDomainQuery,
    headers:
      ActionAssociatetransitgatewaymulticastdomainModel.GET_AssociateTransitGatewayMulticastDomainHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Associates the specified subnets and transit gateway attachments with the specified transit gateway multicast domain.</p> <p>The transit gateway attachment must be in the available state before you can add a resource. Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeTransitGatewayAttachments.html">DescribeTransitGatewayAttachments</a> to see the state of the attachment.</p>',
      operationId: 'GET_AssociateTransitGatewayMulticastDomain',
    },
  })
  .post('/#Action=AssociateTransitGatewayMulticastDomain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAssociatetransitgatewaymulticastdomainModel.POST_AssociateTransitGatewayMulticastDomainQuery,
    headers:
      ActionAssociatetransitgatewaymulticastdomainModel.POST_AssociateTransitGatewayMulticastDomainHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Associates the specified subnets and transit gateway attachments with the specified transit gateway multicast domain.</p> <p>The transit gateway attachment must be in the available state before you can add a resource. Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeTransitGatewayAttachments.html">DescribeTransitGatewayAttachments</a> to see the state of the attachment.</p>',
      operationId: 'POST_AssociateTransitGatewayMulticastDomain',
    },
  })
