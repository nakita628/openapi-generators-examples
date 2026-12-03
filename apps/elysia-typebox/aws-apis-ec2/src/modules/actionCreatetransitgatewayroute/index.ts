import { Elysia, t } from 'elysia'
import { ActionCreatetransitgatewayrouteModel } from './model'

export const actionCreatetransitgatewayroute = new Elysia()
  .get('/#Action=CreateTransitGatewayRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetransitgatewayrouteModel.GET_CreateTransitGatewayRouteQuery,
    headers: ActionCreatetransitgatewayrouteModel.GET_CreateTransitGatewayRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Creates a static route for the specified transit gateway route table.',
      operationId: 'GET_CreateTransitGatewayRoute',
    },
  })
  .post('/#Action=CreateTransitGatewayRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetransitgatewayrouteModel.POST_CreateTransitGatewayRouteQuery,
    headers: ActionCreatetransitgatewayrouteModel.POST_CreateTransitGatewayRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Creates a static route for the specified transit gateway route table.',
      operationId: 'POST_CreateTransitGatewayRoute',
    },
  })
