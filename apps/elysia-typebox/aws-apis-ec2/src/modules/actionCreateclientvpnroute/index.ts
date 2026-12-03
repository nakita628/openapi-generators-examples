import { Elysia, t } from 'elysia'
import { ActionCreateclientvpnrouteModel } from './model'

export const actionCreateclientvpnroute = new Elysia()
  .get('/#Action=CreateClientVpnRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateclientvpnrouteModel.GET_CreateClientVpnRouteQuery,
    headers: ActionCreateclientvpnrouteModel.GET_CreateClientVpnRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Adds a route to a network to a Client VPN endpoint. Each Client VPN endpoint has a route table that describes the available destination network routes. Each route in the route table specifies the path for traﬃc to speciﬁc resources or networks.',
      operationId: 'GET_CreateClientVpnRoute',
    },
  })
  .post('/#Action=CreateClientVpnRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateclientvpnrouteModel.POST_CreateClientVpnRouteQuery,
    headers: ActionCreateclientvpnrouteModel.POST_CreateClientVpnRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Adds a route to a network to a Client VPN endpoint. Each Client VPN endpoint has a route table that describes the available destination network routes. Each route in the route table specifies the path for traﬃc to speciﬁc resources or networks.',
      operationId: 'POST_CreateClientVpnRoute',
    },
  })
