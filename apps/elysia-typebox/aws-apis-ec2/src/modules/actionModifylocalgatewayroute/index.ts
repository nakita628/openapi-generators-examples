import { Elysia, t } from 'elysia'
import { ActionModifylocalgatewayrouteModel } from './model'

export const actionModifylocalgatewayroute = new Elysia()
  .get('/#Action=ModifyLocalGatewayRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifylocalgatewayrouteModel.GET_ModifyLocalGatewayRouteQuery,
    headers: ActionModifylocalgatewayrouteModel.GET_ModifyLocalGatewayRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified local gateway route.',
      operationId: 'GET_ModifyLocalGatewayRoute',
    },
  })
  .post('/#Action=ModifyLocalGatewayRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifylocalgatewayrouteModel.POST_ModifyLocalGatewayRouteQuery,
    headers: ActionModifylocalgatewayrouteModel.POST_ModifyLocalGatewayRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified local gateway route.',
      operationId: 'POST_ModifyLocalGatewayRoute',
    },
  })
