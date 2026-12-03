import { Elysia, t } from 'elysia'
import { ActionCreatevpnconnectionrouteModel } from './model'

export const actionCreatevpnconnectionroute = new Elysia()
  .get('/#Action=CreateVpnConnectionRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatevpnconnectionrouteModel.GET_CreateVpnConnectionRouteQuery,
    headers: ActionCreatevpnconnectionrouteModel.GET_CreateVpnConnectionRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      operationId: 'GET_CreateVpnConnectionRoute',
    },
  })
  .post('/#Action=CreateVpnConnectionRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatevpnconnectionrouteModel.POST_CreateVpnConnectionRouteQuery,
    headers: ActionCreatevpnconnectionrouteModel.POST_CreateVpnConnectionRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      operationId: 'POST_CreateVpnConnectionRoute',
    },
  })
