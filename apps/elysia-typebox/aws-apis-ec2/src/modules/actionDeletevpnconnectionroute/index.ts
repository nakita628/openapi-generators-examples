import { Elysia, t } from 'elysia'
import { ActionDeletevpnconnectionrouteModel } from './model'

export const actionDeletevpnconnectionroute = new Elysia()
  .get('/#Action=DeleteVpnConnectionRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletevpnconnectionrouteModel.GET_DeleteVpnConnectionRouteQuery,
    headers: ActionDeletevpnconnectionrouteModel.GET_DeleteVpnConnectionRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway.',
      operationId: 'GET_DeleteVpnConnectionRoute',
    },
  })
  .post('/#Action=DeleteVpnConnectionRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletevpnconnectionrouteModel.POST_DeleteVpnConnectionRouteQuery,
    headers: ActionDeletevpnconnectionrouteModel.POST_DeleteVpnConnectionRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway.',
      operationId: 'POST_DeleteVpnConnectionRoute',
    },
  })
