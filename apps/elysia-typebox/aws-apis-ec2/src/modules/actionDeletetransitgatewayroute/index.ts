import { Elysia, t } from 'elysia'
import { ActionDeletetransitgatewayrouteModel } from './model'

export const actionDeletetransitgatewayroute = new Elysia()
  .get('/#Action=DeleteTransitGatewayRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetransitgatewayrouteModel.GET_DeleteTransitGatewayRouteQuery,
    headers: ActionDeletetransitgatewayrouteModel.GET_DeleteTransitGatewayRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified route from the specified transit gateway route table.',
      operationId: 'GET_DeleteTransitGatewayRoute',
    },
  })
  .post('/#Action=DeleteTransitGatewayRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetransitgatewayrouteModel.POST_DeleteTransitGatewayRouteQuery,
    headers: ActionDeletetransitgatewayrouteModel.POST_DeleteTransitGatewayRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified route from the specified transit gateway route table.',
      operationId: 'POST_DeleteTransitGatewayRoute',
    },
  })
