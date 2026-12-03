import { Elysia, t } from 'elysia'
import { ActionAssociatetransitgatewayroutetableModel } from './model'

export const actionAssociatetransitgatewayroutetable = new Elysia()
  .get('/#Action=AssociateTransitGatewayRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociatetransitgatewayroutetableModel.GET_AssociateTransitGatewayRouteTableQuery,
    headers:
      ActionAssociatetransitgatewayroutetableModel.GET_AssociateTransitGatewayRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Associates the specified attachment with the specified transit gateway route table. You can associate only one route table with an attachment.',
      operationId: 'GET_AssociateTransitGatewayRouteTable',
    },
  })
  .post('/#Action=AssociateTransitGatewayRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociatetransitgatewayroutetableModel.POST_AssociateTransitGatewayRouteTableQuery,
    headers:
      ActionAssociatetransitgatewayroutetableModel.POST_AssociateTransitGatewayRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Associates the specified attachment with the specified transit gateway route table. You can associate only one route table with an attachment.',
      operationId: 'POST_AssociateTransitGatewayRouteTable',
    },
  })
