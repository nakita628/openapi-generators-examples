import { Elysia, t } from 'elysia'
import { ActionDeletetransitgatewayroutetableModel } from './model'

export const actionDeletetransitgatewayroutetable = new Elysia()
  .get('/#Action=DeleteTransitGatewayRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetransitgatewayroutetableModel.GET_DeleteTransitGatewayRouteTableQuery,
    headers: ActionDeletetransitgatewayroutetableModel.GET_DeleteTransitGatewayRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified transit gateway route table. You must disassociate the route table from any transit gateway route tables before you can delete it.',
      operationId: 'GET_DeleteTransitGatewayRouteTable',
    },
  })
  .post('/#Action=DeleteTransitGatewayRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetransitgatewayroutetableModel.POST_DeleteTransitGatewayRouteTableQuery,
    headers: ActionDeletetransitgatewayroutetableModel.POST_DeleteTransitGatewayRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified transit gateway route table. You must disassociate the route table from any transit gateway route tables before you can delete it.',
      operationId: 'POST_DeleteTransitGatewayRouteTable',
    },
  })
