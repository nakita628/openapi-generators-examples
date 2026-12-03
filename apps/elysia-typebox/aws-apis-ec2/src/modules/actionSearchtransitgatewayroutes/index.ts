import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionSearchtransitgatewayroutesModel } from './model'

export const actionSearchtransitgatewayroutes = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=SearchTransitGatewayRoutes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSearchtransitgatewayroutesModel.GET_SearchTransitGatewayRoutesQuery,
    headers: ActionSearchtransitgatewayroutesModel.GET_SearchTransitGatewayRoutesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Searches for routes in the specified transit gateway route table.',
      operationId: 'GET_SearchTransitGatewayRoutes',
    },
  })
  .post('/#Action=SearchTransitGatewayRoutes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSearchtransitgatewayroutesModel.POST_SearchTransitGatewayRoutesQuery,
    headers: ActionSearchtransitgatewayroutesModel.POST_SearchTransitGatewayRoutesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Searches for routes in the specified transit gateway route table.',
      operationId: 'POST_SearchTransitGatewayRoutes',
    },
  })
