import { Elysia, t } from 'elysia'
import { ActionDisassociatetransitgatewayroutetableModel } from './model'

export const actionDisassociatetransitgatewayroutetable = new Elysia()
  .get('/#Action=DisassociateTransitGatewayRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisassociatetransitgatewayroutetableModel.GET_DisassociateTransitGatewayRouteTableQuery,
    headers:
      ActionDisassociatetransitgatewayroutetableModel.GET_DisassociateTransitGatewayRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Disassociates a resource attachment from a transit gateway route table.',
      operationId: 'GET_DisassociateTransitGatewayRouteTable',
    },
  })
  .post('/#Action=DisassociateTransitGatewayRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisassociatetransitgatewayroutetableModel.POST_DisassociateTransitGatewayRouteTableQuery,
    headers:
      ActionDisassociatetransitgatewayroutetableModel.POST_DisassociateTransitGatewayRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Disassociates a resource attachment from a transit gateway route table.',
      operationId: 'POST_DisassociateTransitGatewayRouteTable',
    },
  })
