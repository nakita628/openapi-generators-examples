import { Elysia, t } from 'elysia'
import { ActionAssociateclientvpntargetnetworkModel } from './model'

export const actionAssociateclientvpntargetnetwork = new Elysia()
  .get('/#Action=AssociateClientVpnTargetNetwork', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociateclientvpntargetnetworkModel.GET_AssociateClientVpnTargetNetworkQuery,
    headers: ActionAssociateclientvpntargetnetworkModel.GET_AssociateClientVpnTargetNetworkHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Associates a target network with a Client VPN endpoint. A target network is a subnet in a VPC. You can associate multiple subnets from the same VPC with a Client VPN endpoint. You can associate only one subnet in each Availability Zone. We recommend that you associate at least two subnets to provide Availability Zone redundancy.</p> <p>If you specified a VPC when you created the Client VPN endpoint or if you have previous subnet associations, the specified subnet must be in the same VPC. To specify a subnet that's in a different VPC, you must first modify the Client VPN endpoint (<a>ModifyClientVpnEndpoint</a>) and change the VPC that's associated with it.</p>",
      operationId: 'GET_AssociateClientVpnTargetNetwork',
    },
  })
  .post('/#Action=AssociateClientVpnTargetNetwork', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociateclientvpntargetnetworkModel.POST_AssociateClientVpnTargetNetworkQuery,
    headers: ActionAssociateclientvpntargetnetworkModel.POST_AssociateClientVpnTargetNetworkHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Associates a target network with a Client VPN endpoint. A target network is a subnet in a VPC. You can associate multiple subnets from the same VPC with a Client VPN endpoint. You can associate only one subnet in each Availability Zone. We recommend that you associate at least two subnets to provide Availability Zone redundancy.</p> <p>If you specified a VPC when you created the Client VPN endpoint or if you have previous subnet associations, the specified subnet must be in the same VPC. To specify a subnet that's in a different VPC, you must first modify the Client VPN endpoint (<a>ModifyClientVpnEndpoint</a>) and change the VPC that's associated with it.</p>",
      operationId: 'POST_AssociateClientVpnTargetNetwork',
    },
  })
