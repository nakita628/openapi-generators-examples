import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionGettransitgatewayroutetableassociationsModel } from './model'

export const actionGettransitgatewayroutetableassociations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=GetTransitGatewayRouteTableAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGettransitgatewayroutetableassociationsModel.GET_GetTransitGatewayRouteTableAssociationsQuery,
    headers:
      ActionGettransitgatewayroutetableassociationsModel.GET_GetTransitGatewayRouteTableAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the associations for the specified transit gateway route table.',
      operationId: 'GET_GetTransitGatewayRouteTableAssociations',
    },
  })
  .post('/#Action=GetTransitGatewayRouteTableAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGettransitgatewayroutetableassociationsModel.POST_GetTransitGatewayRouteTableAssociationsQuery,
    headers:
      ActionGettransitgatewayroutetableassociationsModel.POST_GetTransitGatewayRouteTableAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the associations for the specified transit gateway route table.',
      operationId: 'POST_GetTransitGatewayRouteTableAssociations',
    },
  })
