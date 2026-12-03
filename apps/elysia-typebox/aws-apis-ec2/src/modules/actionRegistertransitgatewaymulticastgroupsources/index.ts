import { Elysia, t } from 'elysia'
import { ActionRegistertransitgatewaymulticastgroupsourcesModel } from './model'

export const actionRegistertransitgatewaymulticastgroupsources = new Elysia()
  .get('/#Action=RegisterTransitGatewayMulticastGroupSources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRegistertransitgatewaymulticastgroupsourcesModel.GET_RegisterTransitGatewayMulticastGroupSourcesQuery,
    headers:
      ActionRegistertransitgatewaymulticastgroupsourcesModel.GET_RegisterTransitGatewayMulticastGroupSourcesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Registers sources (network interfaces) with the specified transit gateway multicast group.</p> <p>A multicast source is a network interface attached to a supported instance that sends multicast traffic. For information about supported instances, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-limits.html#multicast-limits">Multicast Considerations</a> in <i>Amazon VPC Transit Gateways</i>.</p> <p>After you add the source, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SearchTransitGatewayMulticastGroups.html">SearchTransitGatewayMulticastGroups</a> to verify that the source was added to the multicast group.</p>',
      operationId: 'GET_RegisterTransitGatewayMulticastGroupSources',
    },
  })
  .post('/#Action=RegisterTransitGatewayMulticastGroupSources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRegistertransitgatewaymulticastgroupsourcesModel.POST_RegisterTransitGatewayMulticastGroupSourcesQuery,
    headers:
      ActionRegistertransitgatewaymulticastgroupsourcesModel.POST_RegisterTransitGatewayMulticastGroupSourcesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Registers sources (network interfaces) with the specified transit gateway multicast group.</p> <p>A multicast source is a network interface attached to a supported instance that sends multicast traffic. For information about supported instances, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-limits.html#multicast-limits">Multicast Considerations</a> in <i>Amazon VPC Transit Gateways</i>.</p> <p>After you add the source, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SearchTransitGatewayMulticastGroups.html">SearchTransitGatewayMulticastGroups</a> to verify that the source was added to the multicast group.</p>',
      operationId: 'POST_RegisterTransitGatewayMulticastGroupSources',
    },
  })
