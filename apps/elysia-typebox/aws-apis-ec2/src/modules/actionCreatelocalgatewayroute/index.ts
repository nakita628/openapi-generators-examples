import { Elysia, t } from 'elysia'
import { ActionCreatelocalgatewayrouteModel } from './model'

export const actionCreatelocalgatewayroute = new Elysia()
  .get('/#Action=CreateLocalGatewayRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatelocalgatewayrouteModel.GET_CreateLocalGatewayRouteQuery,
    headers: ActionCreatelocalgatewayrouteModel.GET_CreateLocalGatewayRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a static route for the specified local gateway route table. You must specify one of the following targets: </p> <ul> <li> <p> <code>LocalGatewayVirtualInterfaceGroupId</code> </p> </li> <li> <p> <code>NetworkInterfaceId</code> </p> </li> </ul>',
      operationId: 'GET_CreateLocalGatewayRoute',
    },
  })
  .post('/#Action=CreateLocalGatewayRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatelocalgatewayrouteModel.POST_CreateLocalGatewayRouteQuery,
    headers: ActionCreatelocalgatewayrouteModel.POST_CreateLocalGatewayRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a static route for the specified local gateway route table. You must specify one of the following targets: </p> <ul> <li> <p> <code>LocalGatewayVirtualInterfaceGroupId</code> </p> </li> <li> <p> <code>NetworkInterfaceId</code> </p> </li> </ul>',
      operationId: 'POST_CreateLocalGatewayRoute',
    },
  })
