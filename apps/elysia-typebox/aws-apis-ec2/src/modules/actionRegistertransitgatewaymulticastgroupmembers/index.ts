import { Elysia, t } from 'elysia'
import { ActionRegistertransitgatewaymulticastgroupmembersModel } from './model'

export const actionRegistertransitgatewaymulticastgroupmembers = new Elysia()
  .get('/#Action=RegisterTransitGatewayMulticastGroupMembers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRegistertransitgatewaymulticastgroupmembersModel.GET_RegisterTransitGatewayMulticastGroupMembersQuery,
    headers:
      ActionRegistertransitgatewaymulticastgroupmembersModel.GET_RegisterTransitGatewayMulticastGroupMembersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Registers members (network interfaces) with the transit gateway multicast group. A member is a network interface associated with a supported EC2 instance that receives multicast traffic. For information about supported instances, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-limits.html#multicast-limits">Multicast Consideration</a> in <i>Amazon VPC Transit Gateways</i>.</p> <p>After you add the members, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SearchTransitGatewayMulticastGroups.html">SearchTransitGatewayMulticastGroups</a> to verify that the members were added to the transit gateway multicast group.</p>',
      operationId: 'GET_RegisterTransitGatewayMulticastGroupMembers',
    },
  })
  .post('/#Action=RegisterTransitGatewayMulticastGroupMembers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRegistertransitgatewaymulticastgroupmembersModel.POST_RegisterTransitGatewayMulticastGroupMembersQuery,
    headers:
      ActionRegistertransitgatewaymulticastgroupmembersModel.POST_RegisterTransitGatewayMulticastGroupMembersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Registers members (network interfaces) with the transit gateway multicast group. A member is a network interface associated with a supported EC2 instance that receives multicast traffic. For information about supported instances, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-limits.html#multicast-limits">Multicast Consideration</a> in <i>Amazon VPC Transit Gateways</i>.</p> <p>After you add the members, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SearchTransitGatewayMulticastGroups.html">SearchTransitGatewayMulticastGroups</a> to verify that the members were added to the transit gateway multicast group.</p>',
      operationId: 'POST_RegisterTransitGatewayMulticastGroupMembers',
    },
  })
