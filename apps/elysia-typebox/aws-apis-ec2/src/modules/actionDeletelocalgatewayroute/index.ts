import { Elysia, t } from 'elysia'
import { ActionDeletelocalgatewayrouteModel } from './model'

export const actionDeletelocalgatewayroute = new Elysia()
  .get('/#Action=DeleteLocalGatewayRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletelocalgatewayrouteModel.GET_DeleteLocalGatewayRouteQuery,
    headers: ActionDeletelocalgatewayrouteModel.GET_DeleteLocalGatewayRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified route from the specified local gateway route table.',
      operationId: 'GET_DeleteLocalGatewayRoute',
    },
  })
  .post('/#Action=DeleteLocalGatewayRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletelocalgatewayrouteModel.POST_DeleteLocalGatewayRouteQuery,
    headers: ActionDeletelocalgatewayrouteModel.POST_DeleteLocalGatewayRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified route from the specified local gateway route table.',
      operationId: 'POST_DeleteLocalGatewayRoute',
    },
  })
