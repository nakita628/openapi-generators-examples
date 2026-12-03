import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionSearchlocalgatewayroutesModel } from './model'

export const actionSearchlocalgatewayroutes = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=SearchLocalGatewayRoutes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSearchlocalgatewayroutesModel.GET_SearchLocalGatewayRoutesQuery,
    headers: ActionSearchlocalgatewayroutesModel.GET_SearchLocalGatewayRoutesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Searches for routes in the specified local gateway route table.',
      operationId: 'GET_SearchLocalGatewayRoutes',
    },
  })
  .post('/#Action=SearchLocalGatewayRoutes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSearchlocalgatewayroutesModel.POST_SearchLocalGatewayRoutesQuery,
    headers: ActionSearchlocalgatewayroutesModel.POST_SearchLocalGatewayRoutesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Searches for routes in the specified local gateway route table.',
      operationId: 'POST_SearchLocalGatewayRoutes',
    },
  })
