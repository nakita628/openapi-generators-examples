import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionGettransitgatewayroutetablepropagationsModel } from './model'

export const actionGettransitgatewayroutetablepropagations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=GetTransitGatewayRouteTablePropagations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGettransitgatewayroutetablepropagationsModel.GET_GetTransitGatewayRouteTablePropagationsQuery,
    headers:
      ActionGettransitgatewayroutetablepropagationsModel.GET_GetTransitGatewayRouteTablePropagationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the route table propagations for the specified transit gateway route table.',
      operationId: 'GET_GetTransitGatewayRouteTablePropagations',
    },
  })
  .post('/#Action=GetTransitGatewayRouteTablePropagations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGettransitgatewayroutetablepropagationsModel.POST_GetTransitGatewayRouteTablePropagationsQuery,
    headers:
      ActionGettransitgatewayroutetablepropagationsModel.POST_GetTransitGatewayRouteTablePropagationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the route table propagations for the specified transit gateway route table.',
      operationId: 'POST_GetTransitGatewayRouteTablePropagations',
    },
  })
