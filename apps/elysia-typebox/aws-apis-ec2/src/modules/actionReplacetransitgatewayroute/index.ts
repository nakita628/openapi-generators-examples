import { Elysia, t } from 'elysia'
import { ActionReplacetransitgatewayrouteModel } from './model'

export const actionReplacetransitgatewayroute = new Elysia()
  .get('/#Action=ReplaceTransitGatewayRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReplacetransitgatewayrouteModel.GET_ReplaceTransitGatewayRouteQuery,
    headers: ActionReplacetransitgatewayrouteModel.GET_ReplaceTransitGatewayRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Replaces the specified route in the specified transit gateway route table.',
      operationId: 'GET_ReplaceTransitGatewayRoute',
    },
  })
  .post('/#Action=ReplaceTransitGatewayRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReplacetransitgatewayrouteModel.POST_ReplaceTransitGatewayRouteQuery,
    headers: ActionReplacetransitgatewayrouteModel.POST_ReplaceTransitGatewayRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Replaces the specified route in the specified transit gateway route table.',
      operationId: 'POST_ReplaceTransitGatewayRoute',
    },
  })
